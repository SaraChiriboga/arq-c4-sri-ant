package com.udla.sistemasriant.client;

import com.udla.sistemasriant.dto.AntLicenciaDTO;
import org.springframework.stereotype.Component;

import java.util.Random;

@Component
public class AntClient {

    private final Random random = new Random();

    public AntLicenciaDTO consultarPuntos(String identificacion, String placa) {
        System.out.println("🌐 [ANT CLIENT] Intentando conectar con los servidores de la ANT...");

        // Simulamos un retraso de red (1 a 3 segundos) porque la ANT es lenta
        try { Thread.sleep(1000 + random.nextInt(2000)); } catch (InterruptedException e) {}

        // Simulamos la BAJA DISPONIBILIDAD: Falla el 50% de las veces
        if (random.nextBoolean()) {
            System.err.println("❌ [ANT CLIENT] Error 503: Servicio de la ANT no disponible (Timeout).");
            throw new RuntimeException("La web de la ANT no responde en este momento.");
        }

        System.out.println("✅ [ANT CLIENT] Conexión exitosa. Extrayendo datos...");

        // Simulamos la respuesta exitosa (En la vida real aquí iría tu lógica de Web Scraping con Jsoup)
        AntLicenciaDTO respuesta = new AntLicenciaDTO();
        respuesta.setIdentificacion(identificacion);
        respuesta.setPlaca(placa);
        respuesta.setPuntos(30); // Asumimos 30 puntos por defecto
        respuesta.setEstadoLicencia("ACTIVA");

        return respuesta;
    }
}