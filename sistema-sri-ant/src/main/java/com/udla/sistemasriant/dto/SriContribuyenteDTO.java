package com.udla.sistemasriant.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;
import java.io.Serializable;

@Data
@JsonIgnoreProperties(ignoreUnknown = true) // Ignora campos del JSON que no estén en esta clase
public class SriContribuyenteDTO implements Serializable {

    @JsonProperty("numeroRuc")
    private String ruc;

    @JsonProperty("razonSocial")
    private String nombre;

    @JsonProperty("estadoContribuyenteRuc")
    private String estado;

    @JsonProperty("tipoContribuyente")
    private String tipo;

    @JsonProperty("actividadEconomicaPrincipal")
    private String actividadEconomica;

    @JsonProperty("agenteRetencion")
    private String esAgenteRetencion; // Cambiado a String para recibir "SI" o "NO"

    @JsonProperty("contribuyenteEspecial")
    private String esContribuyenteEspecial; // Cambiado a String para recibir "SI" o "NO"
}