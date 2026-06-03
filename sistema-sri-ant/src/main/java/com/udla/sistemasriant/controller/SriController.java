package com.udla.sistemasriant.controller;

import com.udla.sistemasriant.client.SriClient;
import com.udla.sistemasriant.dto.SriContribuyenteDTO;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/sri")
@CrossOrigin(origins = "*")
public class SriController {

    private final SriClient sriClient;

    public SriController(SriClient sriClient) {
        this.sriClient = sriClient;
    }

    @GetMapping("/contribuyente/{ruc}")
    public SriContribuyenteDTO getContribuyente(@PathVariable String ruc) {
        return sriClient.obtenerContribuyente(ruc);
    }
}