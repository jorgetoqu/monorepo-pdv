package com.abarrotes;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.abarrotes.dto.request.CategoriaRequest;
import com.abarrotes.dto.request.DetalleVentaRequest;
import com.abarrotes.dto.request.ProductoRequest;
import com.abarrotes.dto.request.VentaRequest;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.math.BigDecimal;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ApiTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private String adminToken;

    @BeforeEach
    void loginAdmin() throws Exception {
        MvcResult result = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"admin\",\"password\":\"admin123\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").exists())
                .andReturn();
        adminToken = objectMapper.readTree(result.getResponse().getContentAsString()).get("token").asText();
    }

    @Test
    void loginConCredencialesInvalidas() throws Exception {
        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"admin\",\"password\":\"wrong\"}"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void catalogosRequierenAuthSinToken() throws Exception {
        mockMvc.perform(get("/api/v1/catalogos/estatus-general")).andExpect(status().isForbidden());
    }

    @Test
    void listarCatalogosConToken() throws Exception {
        mockMvc.perform(get("/api/v1/catalogos/estatus-general").header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThan(0))));
    }

    @Test
    void crudCategoria() throws Exception {
        CategoriaRequest request = new CategoriaRequest("Bebidas Test " + System.nanoTime(), "Refrescos", (short) 1);
        MvcResult created = mockMvc.perform(post("/api/v1/categorias")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nombre").value(request.nombre()))
                .andReturn();
        long id = objectMapper.readTree(created.getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(get("/api/v1/categorias/" + id).header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(id));

        mockMvc.perform(get("/api/v1/categorias").header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content").isArray());
    }

    @Test
    void crudProductoYVenta() throws Exception {
        CategoriaRequest cat = new CategoriaRequest("Lácteos Test", null, (short) 1);
        MvcResult catResult = mockMvc.perform(post("/api/v1/categorias")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(cat)))
                .andExpect(status().isOk())
                .andReturn();
        long categoriaId =
                objectMapper.readTree(catResult.getResponse().getContentAsString()).get("id").asLong();

        ProductoRequest producto = new ProductoRequest(
                "PROD-TEST-01",
                null,
                "Leche Test",
                null,
                null,
                categoriaId,
                null,
                new BigDecimal("10.00"),
                new BigDecimal("15.00"),
                50,
                5,
                (short) 1);

        mockMvc.perform(post("/api/v1/productos")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(producto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.codigoInterno").value("PROD-TEST-01"));

        VentaRequest venta = new VentaRequest(
                (short) 1,
                List.of(new DetalleVentaRequest("PROD-TEST-01", 2, new BigDecimal("15.00"))),
                null,
                null,
                null,
                null,
                null,
                null);

        mockMvc.perform(post("/api/v1/ventas")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(venta)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.folio").value(startsWith("VEN")))
                .andExpect(jsonPath("$.total").value(30.0));

        mockMvc.perform(get("/api/v1/productos/PROD-TEST-01").header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.producto.stockActual").value(48));
    }

    @Test
    @WithMockUser(username = "cajero", roles = "CAJERO")
    void cajeroNoPuedeCrearCategoria() throws Exception {
        CategoriaRequest request = new CategoriaRequest("Bloqueado", null, (short) 1);
        mockMvc.perform(post("/api/v1/categorias")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isForbidden());
    }

    @Test
    void compraIncrementaStock() throws Exception {
        long categoriaId = crearCategoria("Cat Compra");
        crearProducto("PROD-COM-01", categoriaId, 10);

        String proveedorFolio = crearProveedor("Proveedor Test");

        String body = """
                {
                  "proveedorFolio": "%s",
                  "fechaCompra": "2026-06-02",
                  "detalles": [
                    {"productoCodigo": "PROD-COM-01", "cantidad": 5, "costoUnitario": 8.50}
                  ]
                }
                """.formatted(proveedorFolio);

        mockMvc.perform(post("/api/v1/compras")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.folio").value(startsWith("COM")))
                .andExpect(jsonPath("$.total").value(42.5));

        mockMvc.perform(get("/api/v1/productos/PROD-COM-01").header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.producto.stockActual").value(15));
    }

    @Test
    void ventaSinStockFalla() throws Exception {
        long categoriaId = crearCategoria("Cat Stock");
        crearProducto("PROD-STOCK-01", categoriaId, 1);

        VentaRequest venta = new VentaRequest(
                (short) 1,
                List.of(new DetalleVentaRequest("PROD-STOCK-01", 5, new BigDecimal("15.00"))),
                null,
                null,
                null,
                null,
                null,
                null);

        mockMvc.perform(post("/api/v1/ventas")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(venta)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value(containsString("stock")));
    }

    @Test
    void reporteBajoStock() throws Exception {
        long categoriaId = crearCategoria("Cat Bajo");
        crearProducto("PROD-BAJO-01", categoriaId, 2, 5);

        mockMvc.perform(get("/api/v1/reportes/bajo-stock").header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", not(empty())));
    }

    @Test
    void ajusteManualEntrada() throws Exception {
        long categoriaId = crearCategoria("Cat Ajuste");
        crearProducto("PROD-AJU-01", categoriaId, 10);

        String body = """
                {
                  "productoCodigo": "PROD-AJU-01",
                  "tipo": "ENTRADA",
                  "cantidad": 3,
                  "motivo": "Conteo físico"
                }
                """;

        mockMvc.perform(post("/api/v1/inventario/ajustes")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/v1/productos/PROD-AJU-01").header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.producto.stockActual").value(13));
    }

    private long crearCategoria(String nombre) throws Exception {
        CategoriaRequest cat = new CategoriaRequest(nombre + " " + System.nanoTime(), null, (short) 1);
        MvcResult result = mockMvc.perform(post("/api/v1/categorias")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(cat)))
                .andExpect(status().isOk())
                .andReturn();
        return objectMapper.readTree(result.getResponse().getContentAsString()).get("id").asLong();
    }

    private void crearProducto(String codigo, long categoriaId, int stock) throws Exception {
        crearProducto(codigo, categoriaId, stock, 5);
    }

    private void crearProducto(String codigo, long categoriaId, int stock, int stockMinimo) throws Exception {
        ProductoRequest producto = new ProductoRequest(
                codigo,
                null,
                "Producto " + codigo,
                null,
                null,
                categoriaId,
                null,
                new BigDecimal("10.00"),
                new BigDecimal("15.00"),
                stock,
                stockMinimo,
                (short) 1);
        mockMvc.perform(post("/api/v1/productos")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(producto)))
                .andExpect(status().isOk());
    }

    private String crearProveedor(String nombre) throws Exception {
        String body = """
                {
                  "nombreComercial": "%s",
                  "estatusId": 1
                }
                """.formatted(nombre + " " + System.nanoTime());
        MvcResult result = mockMvc.perform(post("/api/v1/proveedores")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andReturn();
        return objectMapper.readTree(result.getResponse().getContentAsString()).get("folio").asText();
    }
}
