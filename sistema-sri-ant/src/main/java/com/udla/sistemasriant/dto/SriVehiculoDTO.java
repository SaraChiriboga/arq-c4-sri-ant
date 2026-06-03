package com.udla.sistemasriant.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import java.io.Serializable;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class SriVehiculoDTO implements Serializable {

    @JsonProperty("numeroPlaca")
    private String placa;

    @JsonProperty("descripcionMarca")
    private String marca;

    @JsonProperty("descripcionModelo")
    private String modelo;

    @JsonProperty("anioAuto")
    private String anio;

    @JsonProperty("colorVehiculo1")
    private String color;

    @JsonProperty("nombreClase")
    private String clase;
}