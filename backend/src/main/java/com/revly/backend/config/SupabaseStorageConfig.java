package com.revly.backend.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;

@Configuration
public class SupabaseStorageConfig {

    @Bean("supabaseStorageRestClient")
    public RestClient supabaseStorageRestClient(
            @Value("${supabase.base-url}") String baseUrl,
            @Value("${supabase.service-role-key}") String serviceRoleKey
    ) {
        return RestClient.builder()
                .baseUrl(baseUrl)
                .defaultHeader("Authorization", "Bearer " + serviceRoleKey)
                .defaultHeader("apikey", serviceRoleKey)
                .build();
    }
}
