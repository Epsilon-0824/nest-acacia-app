import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { EventsGateway } from 'src/events/events.gateway';

@Injectable()
export class NotiService {
    constructor(private readonly eventsGateway: EventsGateway){}

    // @Cron(CronExpression.EVERY_10_SECONDS)
    // broadcastCron(){
    //     const data = { title: 'มีข่าวใหม่' }
    //     this.eventsGateway.broadcastMessage(data);
    // }
    
    broadcast(){
        const data = { title: 'มีข่าวใหม่' }
        this.eventsGateway.broadcastMessage(data);
    }
}

