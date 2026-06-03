package com.udla.sistemasriant.client;

import com.udla.sistemasriant.dto.SriContribuyenteDTO;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class SriClient {

    private final RestTemplate restTemplate;
    private final String BASE_URL = "https://srienlinea.sri.gob.ec/sri-catastro-sujeto-servicio-internet/rest/ConsolidadoContribuyente/obtenerPorNumerosRuc?&ruc=";

    public SriClient(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public SriContribuyenteDTO obtenerContribuyente(String ruc) {
        String url = BASE_URL + ruc;

        // 1. Recibimos la respuesta como un arreglo (Array) porque así lo envía el SRI
        SriContribuyenteDTO[] respuesta = restTemplate.getForObject(url, SriContribuyenteDTO[].class);

        // 2. Si el arreglo tiene datos, devolvemos el primer contribuyente encontrado
        if (respuesta != null && respuesta.length > 0) {
            return respuesta[0];
        }

        // Si no hay datos, retornamos null
        return null;
    }
}