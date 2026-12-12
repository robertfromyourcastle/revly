package com.revly.backend;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = {
		"supabase.base-url=https://example.supabase.co",
		"supabase.service-role-key=test-service-role-key",
		"supabase.storage.bucket=test-audio"
})
class BackendApplicationTests {

	@Test
	void contextLoads() {
	}

}
