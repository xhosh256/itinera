package cephei.dev.event_service.specification;

import cephei.dev.event_service.entity.Event;
import cephei.dev.event_service.entity.EventComponent;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.JoinType;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDateTime;

public class EventSpecification {

    public static Specification<Event> likeName(String name) {
        return (root, query, cb) -> {
            if(name == null)
                return null;

            return cb.like(
                    cb.lower(root.get("name")),
                    "%" + name.toLowerCase() + "%"
            );
        };
    }

    public static Specification<Event> onDate(LocalDateTime startDate) {
        return (root, query, cb) -> {
            if(startDate == null)
                return null;

            Subquery<LocalDateTime> subquery = query.subquery(LocalDateTime.class);
            Root<EventComponent> component = subquery.from(EventComponent.class);

            subquery.select(cb.least(component.<LocalDateTime>get("startTime")))
                    .where(cb.equal(component.get("event"), root));

            return cb.greaterThan(subquery, startDate);
        };
    }

    public static Specification<Event> hasParticipantsAtLeast(Integer participants) {
        return (root, query, cb) -> {
            if(participants == null)
                return null;

            return cb.greaterThanOrEqualTo(cb.size(root.get("participantIds")), participants);
        };
    }

    public static Specification<Event> atAddress(String address) {
        return (root, query, cb) -> {
            if(address == null)
                return null;

            Subquery<Integer> subquery = query.subquery(Integer.class);
            Root<EventComponent> component = subquery.from(EventComponent.class);

            subquery.select(cb.literal(1))
                    .where(
                            cb.equal(component.get("event"), root),
                            cb.like(
                                    cb.lower(component.get("address")),
                                    "%" + address.toLowerCase() + "%"
                            )
                    );

            return cb.exists(subquery);
        };
    }
}
