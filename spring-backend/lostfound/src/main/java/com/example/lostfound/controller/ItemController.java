package com.example.lostfound.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;

import com.example.lostfound.model.Item;
import com.example.lostfound.repository.ItemRepository;

@RestController
@CrossOrigin
@RequestMapping("/items")
public class ItemController {

    @Autowired
    private ItemRepository repo;

    @PostMapping
    public Item create(@RequestBody Item item) {
        return repo.save(item);
    }

    @GetMapping
    public List<Item> getAll() {
        return repo.findAll();
    }
}