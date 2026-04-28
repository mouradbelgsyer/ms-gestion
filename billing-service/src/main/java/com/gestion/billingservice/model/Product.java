/*package com.gestion.billingservice.model;

import lombok.* ;

@Getter @Setter
public class Product {
    private String id;
    private String name;
    private String modele;
    private double price;
    private int quantity;
}*/

package com.gestion.billingservice.model;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {

    private Long id;
    private String model;
    private String type;
    private Double price;
    private Integer quantity;


}
