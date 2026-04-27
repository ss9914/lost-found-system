package com.example.lostfound.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.example.lostfound.model.Item;

public interface ItemRepository extends MongoRepository<Item, String> {
}