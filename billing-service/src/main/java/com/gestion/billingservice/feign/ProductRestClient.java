package com.gestion.billingservice.feign;

import com.gestion.billingservice.model.Customer;
import com.gestion.billingservice.model.Product;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "INVENTORY-SERVICE")
public interface ProductRestClient {

    @GetMapping("/products/{id}")
    @CircuitBreaker(name = "product-service", fallbackMethod = "getDefaultProduct")
    Product findProductById(@PathVariable("id") Long id);

    default Product getDefaultProduct (Long id, Exception exception) {

        Product product = new Product();
        product.setId(id);
        product.setType("type non chargé");
        product.setModel("model non chargé");
        product.setPrice(0.00);
        product.setQuantity(0);
        return product;
    }

}