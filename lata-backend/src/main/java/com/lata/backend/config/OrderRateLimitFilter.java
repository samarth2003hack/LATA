package com.lata.backend.config;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.Duration;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

// Stops one network address from sending orders over and over.
// Counts are kept in memory, so they reset when the backend restarts.
@Component
public class OrderRateLimitFilter extends OncePerRequestFilter {

    private static final Set<String> ORDER_PATHS = Set.of("/api/orders", "/api/me/orders");
    private static final long WINDOW_MS = Duration.ofHours(1).toMillis();

    private record Window(long startedAt, int count) {}

    private final Map<String, Window> windows = new ConcurrentHashMap<>();
    private final int maxPerHour;

    public OrderRateLimitFilter(@Value("${app.orders.max-per-hour:20}") int maxPerHour) {
        this.maxPerHour = maxPerHour;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return !"POST".equals(request.getMethod())
                || !ORDER_PATHS.contains(request.getServletPath());
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                                    FilterChain chain) throws ServletException, IOException {
        long now = System.currentTimeMillis();

        // Forget old entries so the map can't grow for ever
        if (windows.size() > 1000) {
            windows.values().removeIf(w -> now - w.startedAt() >= WINDOW_MS);
        }

        // getRemoteAddr, not X-Forwarded-For: a sender can type anything into that header
        Window window = windows.compute(request.getRemoteAddr(), (address, old) ->
                old == null || now - old.startedAt() >= WINDOW_MS
                        ? new Window(now, 1)
                        : new Window(old.startedAt(), old.count() + 1));

        if (window.count() > maxPerHour) {
            response.setStatus(429);
            response.setContentType("application/problem+json");
            response.getWriter().write(
                    "{\"status\":429,\"detail\":\"Too many orders from this connection. "
                            + "Please try again later or contact us on WhatsApp.\"}");
            return;
        }
        chain.doFilter(request, response);
    }
}
