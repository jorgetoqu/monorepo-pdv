package com.abarrotes.util;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

public final class PageableUtil {

    private PageableUtil() {}

    public static Pageable of(int page, int size, String sort) {
        int safePage = Math.max(page, 0);
        int safeSize = size <= 0 ? 20 : Math.min(size, 100);
        if (sort == null || sort.isBlank()) {
            return PageRequest.of(safePage, safeSize);
        }
        String[] parts = sort.split(",");
        String property = parts[0].trim();
        if (parts.length > 1 && parts[1].trim().equalsIgnoreCase("desc")) {
            return PageRequest.of(safePage, safeSize, Sort.by(property).descending());
        }
        return PageRequest.of(safePage, safeSize, Sort.by(property).ascending());
    }
}
