package UrbanVastra.Urban_vastra_Backend.service;

import UrbanVastra.Urban_vastra_Backend.exception.UserException;
import UrbanVastra.Urban_vastra_Backend.model.User;

public interface UserService {
    public User findUserById(Long userId) throws UserException;
    public User findUserProfileByJwt(String jwt) throws UserException;
    public User updateUser(Long userId, User req) throws UserException;
}
