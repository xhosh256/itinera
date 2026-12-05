package cephei.dev.profile_service.repository;

import aj.org.objectweb.asm.commons.Remapper;
import cephei.dev.profile_service.dto.ProfilePreviewReadDto;
import cephei.dev.profile_service.entity.Profile;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface ProfileRepository extends JpaRepository<Profile, Integer> {
    Optional<Profile> findByUserId(Integer userId);

    @Query("""
        select p from Profile p
        where lower(concat(p.firstname, ' ', p.lastname)) like lower(concat('%', :name, '%')) 
        and exists (
            select f.id from Friendship f
            where f.status = 'ACCEPTED'
            and (
                (f.friend.userId = :userId and f.user.userId = p.userId)
                    or
                (f.friend.userId = p.userId and f.user.userId = :userId)    
            )
        )
    """)
    Page<Profile> findFriendsToInvite(Integer userId, String name, Pageable pageable);
}
