package com.udla.sistemasriant.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import java.io.Serializable;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class SriVehiculoDTO implements Serializable {

    @JsonProperty("codigoVehiculo")
    private Integer codigoVehiculo;

    @JsonProperty("numeroPlaca")
    private String placa;

    @JsonProperty("numeroCamvCpn")
    private String numeroCamvCpn;

    @JsonProperty("colorVehiculo1")
    private String color1;

    @JsonProperty("colorVehiculo2")
    private String color2;

    @JsonProperty("cilindraje")
    private String cilindraje;

    @JsonProperty("nombreClase")
    private String clase;

    @JsonProperty("descripcionMarca")
    private String marca;

    @JsonProperty("descripcionModelo")
    private String modelo;

    @JsonProperty("anioAuto")
    private Integer anio;

    @JsonProperty("descripcionPais")
    private String paisOrigen;

    @JsonProperty("mensajeMotivoAuto")
    private String mensajeMotivo;

    @JsonProperty("aplicaCuota")
    private Boolean aplicaCuota;

    @JsonProperty("fechaUltimaMatricula")
    private String fechaUltimaMatricula;

    @JsonProperty("fechaCaducidadMatricula")
    private String fechaCaducidadMatricula;

    @JsonProperty("fechaCompraRegistro")
    private String fechaCompraRegistro;

    @JsonProperty("fechaRevision")
    private String fechaRevision;

    @JsonProperty("descripcionCanton")
    private String canton;

    @JsonProperty("descripcionServicio")
    private String servicio;

    @JsonProperty("ultimoAnioPagado")
    private Integer ultimoAnioPagado;

    @JsonProperty("prohibidoEnajenar")
    private String prohibidoEnajenar;

    @JsonProperty("observacion")
    private String observacion;

    @JsonProperty("estadoExoneracion")
    private String estadoExoneracion;

    @JsonProperty("verMensajeElectricos")
    private Boolean verMensajeElectricos;
}