package com.udla.sistemasriant.dto;

import lombok.Data;
import java.io.Serializable;

@Data
public class AntLicenciaDTO implements Serializable {
    private String identificacion;
    private String placa;
    private int puntos;
    private String estadoLicencia;
}