package com.gestion.gatewayservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.ReactiveDiscoveryClient;
import org.springframework.cloud.gateway.discovery.DiscoveryClientRouteDefinitionLocator;
import org.springframework.cloud.gateway.discovery.DiscoveryLocatorProperties;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class GatewayServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(GatewayServiceApplication.class, args);
	}
// code static remplaçant le fichier application.yaml
	/*@Bean
	public RouteLocator routes(RouteLocatorBuilder builder) {
		return builder.routes()
				.route("customer-service", r -> r.path("/customers/**")
						.uri("lb://CUSTOMER-SERVICE"))
				.route("inventory-service", r -> r.path("/products/**")
						.uri("lb://INVENTORY-SERVICE"))
				.build();
	}*/
	@Bean
	public DiscoveryClientRouteDefinitionLocator dynamicRoutes(
			ReactiveDiscoveryClient rdc , DiscoveryLocatorProperties dlp)
	{
		return new DiscoveryClientRouteDefinitionLocator(rdc , dlp);
	}
}