package cephei.dev.profile_service.repository;

import cephei.dev.profile_service.dto.InvitePreview;
import cephei.dev.profile_service.entity.Friendship;
import cephei.dev.profile_service.entity.FriendshipStatus;
import cephei.dev.profile_service.entity.Profile;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.web.PageableDefault;

import java.util.List;
import java.util.Optional;

public interface FriendshipRepository extends JpaRepository<Friendship, Long> {

    @Query("""
        select f from Friendship f
        where f.status = :status and
        (f.friend.id = :profileId or f.user.id = :profileId)
    """)
    List<Friendship> findAllByProfileIdAndStatus(FriendshipStatus status, Integer profileId);

    @Query("""
        select f from Friendship f
        where (f.user.userId = :userId and f.friend.userId = :friendId)
        or (f.friend.userId = :userId and f.user.userId = :friendId)
    """)
    Optional<Friendship> findFriendshipByFriendIds(Integer userId, Integer friendId);

    @Query("""
        select f from Friendship f
        where f.friend.userId = :myId and f.status = :status
    """)
    Page<Friendship> findAllFriendRequests(Integer myId, FriendshipStatus status, Pageable pageable);

    @Query("""
        select f from Friendship f 
        where (f.friend.userId = :userId or f.user.userId = :userId)
        and f.status = 'ACCEPTED'
    """)
    Page<Friendship> findAllFriends(Integer userId, Pageable pageable);

    @Query("""
        select f from Friendship f
            where f.status = :friendshipStatus and f.user.id = :id
    """)
    List<Friendship> findMyRequested(FriendshipStatus friendshipStatus, Integer id);

    Integer user(Profile user);

    @Query("""
        select count(*) from Friendship f
        where f.friend.userId = :id and f.status = 'PENDING'
    """)
    Long getFriendRequestsCount(Integer id);
}
