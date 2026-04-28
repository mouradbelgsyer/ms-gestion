//original code

package com.gestion.billingservice.feign;

import com.gestion.billingservice.model.Customer;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;


@FeignClient(name = "CUSTOMER-SERVICE")
public interface CustomerRestClient {

    @GetMapping("/customers/{id}")
    @CircuitBreaker(name = "customer-service", fallbackMethod = "getDefaultCustomer")
    Customer findCustomerById(@PathVariable("id") Long id);

    default Customer getDefaultCustomer(Long id, Exception exception) {

        Customer customer = new Customer();
        customer.setId(id);
        customer.setName("nom client non chargé");
        customer.setEmail("Email non chargé");
        customer.setPhone("Phone non chargé");
        customer.setIdentity("identity non chargé");
        return customer;
    }
}


//fin original code

