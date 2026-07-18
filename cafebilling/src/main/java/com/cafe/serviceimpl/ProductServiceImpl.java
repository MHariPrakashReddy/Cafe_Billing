package com.cafe.serviceimpl;

import com.cafe.entity.Product;
import com.cafe.repository.ProductRepository;
import com.cafe.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductRepository repository;

    @Override
    public Product saveProduct(Product product) {
        return repository.save(product);
    }

    @Override
    public List<Product> getAllProducts() {
        return repository.findAll();
    }

    @Override
    public Product getProductById(Integer id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Product updateProduct(Integer id, Product product) {

        Product oldProduct = repository.findById(id).orElse(null);

        if (oldProduct != null) {
            oldProduct.setName(product.getName());
            oldProduct.setPrice(product.getPrice());
            oldProduct.setDescription(product.getDescription());
            oldProduct.setStatus(product.getStatus());
            oldProduct.setCategory(product.getCategory());

            return repository.save(oldProduct);
        }

        return null;
    }

    @Override
    public void deleteProduct(Integer id) {
        repository.deleteById(id);
    }
}