// package com.examly.springapp.controller;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.web.bind.annotation.PostMapping;
// import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.RestController;

// import com.examly.springapp.model.User;
// import com.examly.springapp.service.UserService;

// @RestController
// @RequestMapping("/auth")
// class UserController {
//     @Autowired
//     UserService ser;

//     @PostMapping("/reg")
//     public String insert(User ent){
//         ser.insert(ent);
//         return ("User inserted successfully");
//     }
// }
