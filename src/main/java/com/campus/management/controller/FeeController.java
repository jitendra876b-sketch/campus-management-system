package com.campus.management.controller;

import com.campus.management.dto.FeeRequest;
import com.campus.management.dto.FeeResponse;
import com.campus.management.service.FeeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import java.util.List;

@RestController
@RequestMapping("/api/admin/fees")
@CrossOrigin("*")
public class FeeController {

    private final FeeService feeService;

    public FeeController(FeeService feeService) {
        this.feeService = feeService;
    }

    // Add Fee
    @PostMapping
    public ResponseEntity<FeeResponse> addFee(
            @Valid @RequestBody FeeRequest request) {

        return ResponseEntity.ok(
                feeService.addFee(request)
        );
    }

    // Get All Fees
    @GetMapping
    public ResponseEntity<List<FeeResponse>> getAllFees() {

        return ResponseEntity.ok(
                feeService.getAllFees()
        );
    }

    // Get Total Fees
    @GetMapping("/total")
    public ResponseEntity<Double> getTotalFees() {

        return ResponseEntity.ok(
                feeService.getTotalFees()
        );
    }

    // Search Fees
    @GetMapping("/search")
    public ResponseEntity<List<FeeResponse>> searchFees(
            @RequestParam String keyword) {

        return ResponseEntity.ok(
                feeService.searchFees(keyword)
        );
    }

    // Filter Fees By Status
    @GetMapping("/filter")
    public ResponseEntity<List<FeeResponse>> getFeesByStatus(
            @RequestParam String status) {

        return ResponseEntity.ok(
                feeService.getFeesByStatus(status)
        );
    }

    // Get Fee By Id
    @GetMapping("/{id}")
    public ResponseEntity<FeeResponse> getFeeById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                feeService.getFeeById(id)
        );
    }

    // Update Fee
    @PutMapping("/{id}")
    public ResponseEntity<FeeResponse> updateFee(
            @PathVariable Long id,
            @Valid @RequestBody FeeRequest request) {

        return ResponseEntity.ok(
                feeService.updateFee(id, request)
        );
    }

    // Delete Fee
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteFee(
            @PathVariable Long id) {

        feeService.deleteFee(id);

        return ResponseEntity.ok(
                "Fee Deleted Successfully"
        );
    }
}