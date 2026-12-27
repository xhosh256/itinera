package cephei.dev.chat_service.configuration;

import feign.RequestInterceptor;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpHeaders;
import org.springframework.messaging.simp.SimpAttributes;
import org.springframework.messaging.simp.SimpAttributesContextHolder;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.util.Arrays;

@Configuration
public class FeignConfiguration {

    @Bean
    public RequestInterceptor requestInterceptor() {
        return template -> {

            String token = null;

            SimpAttributes attributes =
                    SimpAttributesContextHolder.getAttributes();

            if(attributes != null) {
                token = (String) attributes.getAttribute("jwt");
            }

            if(token == null) {
                ServletRequestAttributes requestAttributes =
                        (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();

                if(requestAttributes != null) {
                    HttpServletRequest request =
                            requestAttributes.getRequest();

                    Cookie[] cookies = request.getCookies();

                    if(cookies != null) {
                        Arrays.stream(cookies)
                            .filter(c -> c.getName().equals("jwt"))
                            .findFirst()
                            .ifPresent(value ->
                                template.header(
                                    "Cookie",
                                    "jwt="+value.getValue()
                                ));
                    }
                }
            }

            if(token != null) {
                template.header(
                        HttpHeaders.COOKIE,
                        "jwt="+token
                );
            }
        };
    }
}
