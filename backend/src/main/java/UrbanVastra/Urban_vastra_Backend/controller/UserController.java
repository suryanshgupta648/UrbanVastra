package UrbanVastra.Urban_vastra_Backend.controller;

import UrbanVastra.Urban_vastra_Backend.exception.UserException;
import UrbanVastra.Urban_vastra_Backend.model.User;
import UrbanVastra.Urban_vastra_Backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("/profile")
    public ResponseEntity<User> getUserProfileHandler(@RequestHeader("Authorization") String jwt) throws UserException {
        // Bearer jwt
        String token = jwt;
        if(jwt.startsWith("Bearer ")){
            token = jwt.substring(7);
        }
        User user = userService.findUserProfileByJwt(token);
        return new ResponseEntity<>(user, HttpStatus.ACCEPTED);
    }

    @PutMapping("/profile")
    public ResponseEntity<User> updateUserProfileHandler(@RequestHeader("Authorization") String jwt, @RequestBody User req) throws UserException {
        String token = jwt;
        if(jwt.startsWith("Bearer ")){
            token = jwt.substring(7);
        }
        User user = userService.findUserProfileByJwt(token);
        
        User updatedUser = userService.updateUser(user.getId(), req);
        return new ResponseEntity<>(updatedUser, HttpStatus.OK);
    }
}
