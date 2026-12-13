package cephei.dev.event_service.repository;

import cephei.dev.event_service.dto.MyEventsStatistics;
import cephei.dev.event_service.entity.Event;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDateTime;
import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long>, JpaSpecificationExecutor<Event> {
    Page<Event> findAllByHostId(Integer host, Pageable pageable);

    Page<Event> findAllByParticipantIdsContaining(Integer participantId, Pageable pageable);


    @Query("""
        SELECT e FROM Event e
        JOIN e.components c
        WHERE e.visibility = 'PUBLIC'
          AND c.startTime > :now
        GROUP BY e
        ORDER BY MIN(c.startTime) ASC
    """)
    Page<Event> findUpcomingEvents(LocalDateTime now, Pageable pageable);


    @Query("""
        select 
            (select count(*) from Event e where :id member of e.participantIds) 
                as totalEvents,
            (select count(*) from Event e where e.hostId = :id ) 
                as totalHostedEvents,
            (select count(*) from Event e where :id member of e.participantIds
                and exists (
                    select 1
                    from EventComponent ec
                    where e = ec.event
                )
                and not exists (
                    select 1
                    from EventComponent ec
                    where e = ec.event and ec.startTime > :now)
                ) as totalFinishedEvents
    """)
    MyEventsStatistics getTotal(Integer id, LocalDateTime now);

    @Query("""
        select e from Event e
        where (:id member of e.participantIds and
            exists (
                select 1
                from EventComponent ec
                where ec.event.id = e.id
                    and ec.startTime between :now and :nextWeek 
            )
        )
    """)
    List<Event> getWeeklyEvents(Integer id, LocalDateTime now, LocalDateTime nextWeek, Pageable pageable);


    @Query("""
        select e from Event e
        join EventComponent ec on e.id = ec.event.id
        where :id member of e.participantIds and ec.startTime > :now
        group by e
        order by MIN(ec.startTime) asc
    """)
    List<Event> getNextEvent(LocalDateTime now, Integer id, Pageable pageable);

    @Query("""
        select e from Event e
        where e.name like concat('%', :name, '%') and e.hostId = :userId
    """)
    Page<Event> findMyCreatedByName(Integer userId, String name, Pageable pageable);

    @Query("""
        select e from Event e
        where :id member of e.participantIds and e.name like concat('%', :name, '%')
        """)
    Page<Event> findMyJoinedByName(Integer id, String name, Pageable pageable);

}
