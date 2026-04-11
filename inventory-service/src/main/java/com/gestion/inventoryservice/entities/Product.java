package com.gestion.inventoryservice.entities;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "PRODUCT")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {

    @Id
    private Long id;
    private String modele;
    private String name;
    private double price;
    private int quantity;
}