package com.abarrotes.seed;

import com.abarrotes.domain.CatalogIds;
import com.abarrotes.domain.CuponTipo;
import com.abarrotes.entity.Cliente;
import com.abarrotes.entity.Cupon;
import com.abarrotes.entity.Rol;
import com.abarrotes.entity.Usuario;
import com.abarrotes.repository.ClienteRepository;
import com.abarrotes.repository.CuponRepository;
import com.abarrotes.repository.RolRepository;
import com.abarrotes.repository.UsuarioRepository;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Set;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class DataSeeder implements ApplicationRunner {

    private final UsuarioRepository usuarioRepository;
    private final RolRepository rolRepository;
    private final ClienteRepository clienteRepository;
    private final CuponRepository cuponRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(
            UsuarioRepository usuarioRepository,
            RolRepository rolRepository,
            ClienteRepository clienteRepository,
            CuponRepository cuponRepository,
            PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.rolRepository = rolRepository;
        this.clienteRepository = clienteRepository;
        this.cuponRepository = cuponRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        seedClienteMostrador();
        seedCuponDemo();
        if (usuarioRepository.findByUsername("admin").isEmpty()) {
            createUser("admin", "admin123", "Administrador", CatalogIds.ROL_ADMIN);
        }
        if (usuarioRepository.findByUsername("cajero").isEmpty()) {
            createUser("cajero", "cajero123", "Cajero Demo", CatalogIds.ROL_CAJERO);
        }
    }

    private void seedClienteMostrador() {
        if (clienteRepository.findFirstByEsMostradorTrue().isPresent()) {
            return;
        }
        Cliente c = new Cliente();
        c.setNombre("Cliente mostrador");
        c.setEsMostrador(true);
        c.setEstatusId(CatalogIds.ESTATUS_ACTIVO);
        c.setFechaRegistro(LocalDateTime.now());
        c.setRegistroPor("system");
        clienteRepository.save(c);
    }

    private void seedCuponDemo() {
        if (cuponRepository.findByCodigoIgnoreCase("BIENVENIDA10").isPresent()) {
            return;
        }
        Cupon cupon = new Cupon();
        cupon.setCodigo("BIENVENIDA10");
        cupon.setTipo(CuponTipo.PORCENTAJE);
        cupon.setValor(new BigDecimal("10.00"));
        cupon.setFechaInicio(LocalDate.now().minusDays(1));
        cupon.setFechaFin(LocalDate.now().plusYears(1));
        cupon.setUsosMaximos(1000);
        cupon.setUsosActuales(0);
        cupon.setEstatusId(CatalogIds.ESTATUS_ACTIVO);
        cupon.setFechaRegistro(LocalDateTime.now());
        cupon.setRegistroPor("system");
        cuponRepository.save(cupon);
    }

    private void createUser(String username, String password, String nombre, short rolId) {
        Rol rol = rolRepository.findById(rolId).orElseThrow();
        Usuario u = new Usuario();
        u.setUsername(username);
        u.setPasswordHash(passwordEncoder.encode(password));
        u.setNombre(nombre);
        u.setEstatusId(CatalogIds.ESTATUS_ACTIVO);
        u.setFechaRegistro(LocalDateTime.now());
        u.setRegistroPor("system");
        u.setRoles(Set.of(rol));
        usuarioRepository.save(u);
    }
}
