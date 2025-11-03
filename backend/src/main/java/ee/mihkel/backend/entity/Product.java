package ee.mihkel.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    // CascadeType.ALL ---> kui lisatakse Product, siis pannakse tema küljest "name" väärtus
    // ProductName tabelisse.
    @OneToOne(cascade = CascadeType.ALL) // viskab errori kui keegi teine toode võtab sama ProductName ID enda sisse
    private ProductName name; // ProductName tabelis on täpselt sama palju kirjeid kui Product tabelis
    private double price;
    @ManyToOne // keegi teine saab sama ProductCategory enda kategooriasse panna
    private ProductCategory category;
    private String image;
}
