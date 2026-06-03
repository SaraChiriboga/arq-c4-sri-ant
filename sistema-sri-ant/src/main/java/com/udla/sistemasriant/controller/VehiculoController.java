package com.udla.sistemasriant.controller;

import com.udla.sistemasriant.client.VehiculoClient;
import com.udla.sistemasriant.dto.SriVehiculoDTO;
import com.udla.sistemasriant.service.CacheService;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;

@RestController
@RequestMapping("/api/vehiculo")
@CrossOrigin(origins = "*")
public class VehiculoController {

    private final CacheService cacheService;
    private final VehiculoClient vehiculoClient;

    public VehiculoController(CacheService cacheService, VehiculoClient vehiculoClient) {
        this.cacheService = cacheService;
        this.vehiculoClient = vehiculoClient;
    }

    @GetMapping("/{placa}")
    public SriVehiculoDTO getInformacionVehiculo(@PathVariable String placa) {

        String cacheKey = "vehiculo:placa:" + placa;
        Duration ttl = Duration.ofDays(7); // Caché prolongado

        return cacheService.obtenerConCache(
                cacheKey,
                SriVehiculoDTO.class,
                ttl,
                () -> vehiculoClient.obtenerVehiculo(placa)
        );
    }
}