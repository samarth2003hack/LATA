package com.lata.backend.dto;

import com.lata.backend.entity.CustomerOrder;
import com.lata.backend.entity.MeasurementProfile;
import com.lata.backend.entity.OrderItem;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public record OrderDetails(
        Long orderId,
        String deliveryMethod,
        String address,
        String city,
        String pincode,
        String notes,
        List<Item> items
) {
    public record Item(Long itemId, boolean custom, String title, String detail, int quantity, BigDecimal unitPriceInr,
                       String notes, String measurementsFor, Map<String, BigDecimal> measurements) {

        static Item from(OrderItem item) {
            var variant = item.getVariant();
            var design = item.getDesign();
            MeasurementProfile profile = item.getMeasurementProfile();

            String title;
            String detail;
            if (variant != null) {
                title = variant.getProduct().getName();
                detail = variant.getColor() + " · " + variant.getSize() + " · " + variant.getSku();
            } else {
                title = design != null ? design.getTitle() : item.getService().getName();
                detail = design != null ? design.getDesignCode() : null;
            }

            return new Item(item.getId(), variant == null, title, detail, item.getQuantity(), item.getUnitPriceInr(),
                    item.getCustomizationNotes(),
                    profile != null ? profile.getProfileName() : null,
                    profile != null ? measurementsOf(profile) : Map.of());
        }

        // Only the boxes the customer filled in, in a fixed order
        private static Map<String, BigDecimal> measurementsOf(MeasurementProfile p) {
            Map<String, BigDecimal> values = new LinkedHashMap<>();
            put(values, "Bust", p.getBustIn());
            put(values, "Waist", p.getWaistIn());
            put(values, "Hip", p.getHipIn());
            put(values, "Shoulder", p.getShoulderIn());
            put(values, "Sleeve length", p.getSleeveLengthIn());
            put(values, "Arm round", p.getArmRoundIn());
            put(values, "Blouse length", p.getBlouseLengthIn());
            put(values, "Front neck depth", p.getFrontNeckDepthIn());
            put(values, "Back neck depth", p.getBackNeckDepthIn());
            return values;
        }

        private static void put(Map<String, BigDecimal> values, String label, BigDecimal value) {
            if (value != null) values.put(label, value);
        }
    }

    public static OrderDetails from(CustomerOrder order, List<OrderItem> items) {
        return new OrderDetails(order.getId(), order.getDeliveryMethod(),
                order.getShipAddressLine(), order.getShipCity(), order.getShipPincode(),
                order.getNotes(), items.stream().map(Item::from).toList());
    }
}