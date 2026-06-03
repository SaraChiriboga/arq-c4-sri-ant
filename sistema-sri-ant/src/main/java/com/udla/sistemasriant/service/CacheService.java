package com.udla.sistemasriant.service;

import com.udla.sistemasriant.config.JsonConverter;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import java.time.Duration;
import java.util.function.Supplier;

@Service
public class CacheService {

    private final StringRedisTemplate redisTemplate;
    private final JsonConverter jsonConverter;

    public CacheService(StringRedisTemplate redisTemplate, JsonConverter jsonConverter) {
        this.redisTemplate = redisTemplate;
        this.jsonConverter = jsonConverter;
    }

    /**
     * Patrón Cache-Aside genérico
     * @param key La llave única para Redis (ej. "ant:puntos:1725...")
     * @param clazz La clase a la que convertiremos el JSON
     * @param ttl Tiempo de vida en caché
     * @param apiCall La función que llama a la API real si falla el caché
     */
    public <T> T obtenerConCache(String key, Class<T> clazz, Duration ttl, Supplier<T> apiCall) {
        // 1. Buscar en caché
        String cachedJson = redisTemplate.opsForValue().get(key);
        if (cachedJson != null) {
            System.out.println("✅ [CACHE HIT] Datos obtenidos desde Redis para: " + key);
            return jsonConverter.fromJson(cachedJson, clazz);
        }

        // 2. Si no está en caché, ejecutar la llamada a la API
        System.out.println("⚠️ [CACHE MISS] Consultando API externa para: " + key);
        T response = apiCall.get();

        // 3. Si la API responde bien, guardar en caché
        if (response != null) {
            String jsonToCache = jsonConverter.toJson(response);
            redisTemplate.opsForValue().set(key, jsonToCache, ttl);
            System.out.println("💾 [CACHE SAVE] Datos guardados en Redis. Expira en: " + ttl.toHours() + " horas.");
        }

        return response;
    }
}