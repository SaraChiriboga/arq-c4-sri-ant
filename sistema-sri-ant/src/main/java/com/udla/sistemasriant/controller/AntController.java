package com.udla.sistemasriant.controller;

import com.udla.sistemasriant.client.AntClient;
import com.udla.sistemasriant.dto.AntLicenciaDTO;
import com.udla.sistemasriant.service.CacheService;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;

@RestController
@RequestMapping("/api/ant")
@CrossOrigin(origins = "*")
public class AntController {

    private final CacheService cacheService;
    private final AntClient antClient;

    public AntController(CacheService cacheService, AntClient antClient) {
        this.cacheService = cacheService;
        this.antClient = antClient;
    }

    @GetMapping("/licencia/{identificacion}/{placa}")
    public AntLicenciaDTO getPuntosLicencia(@PathVariable String identificacion, @PathVariable String placa) {

        // 1. Generamos una llave única para este usuario y vehículo
        String cacheKey = "ant:puntos:" + identificacion + ":" + placa;

        // 2. Definimos que los puntos de la licencia se guarden por 24 horas en Redis
        Duration ttl = Duration.ofHours(24);

        // 3. Ejecutamos el patrón Cache-Aside
        return cacheService.obtenerConCache(
                cacheKey,
                AntLicenciaDTO.class,
                ttl,
                () -> antClient.consultarPuntos(identificacion, placa) // Esto solo se ejecuta si NO hay caché
        );
    }
}