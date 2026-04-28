package com.gestion.billingservice.web;

import com.gestion.billingservice.entities.Bill;
import com.gestion.billingservice.model.Customer;
import com.gestion.billingservice.feign.CustomerRestClient;
import com.gestion.billingservice.feign.ProductRestClient;
import com.gestion.billingservice.repositories.BillRepository;
import com.gestion.billingservice.repositories.ProductItemRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
@RequestMapping("/api")
public class BillRestController {

    @Autowired
    private BillRepository billRepository;

    @Autowired
    private ProductItemRepository productItemRepository;

    @Autowired
    private CustomerRestClient customerRestClient;

    @Autowired
    private ProductRestClient productRestClient;

    @GetMapping("/bills/{id}")
    public Bill getBillById(@PathVariable Long id) {

        Bill bill = billRepository.findById(id).get();

        // Charger customer
        Customer customer =
                customerRestClient.findCustomerById(
                        bill.getCustomerId()
                );

        bill.setCustomer(customer);

        // Charger produits
        bill.getProductItems().forEach(pi -> {

            pi.setProduct(
                    productRestClient.findProductById(
                            pi.getProductId()
                    )
            );

        });

        return bill;
    }
}