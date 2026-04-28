package com.gestion.billingservice.model;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class Customer {

    private Long id;
    private String name;
    private String identity;
    private String email;
    private String phone;
}
