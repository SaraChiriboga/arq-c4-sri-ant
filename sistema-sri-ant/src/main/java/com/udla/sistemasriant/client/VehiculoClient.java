package com.udla.sistemasriant.client;

import com.udla.sistemasriant.dto.SriVehiculoDTO;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class VehiculoClient {

    private final RestTemplate restTemplate;
    private final String BASE_URL = "https://srienlinea.sri.gob.ec/sri-matriculacion-vehicular-recaudacion-servicio-internet/rest/BaseVehiculo/obtenerPorNumeroPlacaOPorNumeroCampvOPorNumeroCpn?numeroPlacaCampvCpn=";

    public VehiculoClient(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public SriVehiculoDTO obtenerVehiculo(String placa) {
        String url = BASE_URL + placa;

        // El SRI devuelve directamente un objeto JSON para los vehículos, no un arreglo.
        return restTemplate.getForObject(url, SriVehiculoDTO.class);
    }
}