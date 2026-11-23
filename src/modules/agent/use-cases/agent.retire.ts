import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma/prisma.service.js';
import { AgentRepository } from '../repositories/agent.repository.js';

@Injectable()
export class RetireAgentUseCase {
    constructor(
        private readonly prisma: PrismaService,
        private readonly agentRepository: AgentRepository,
    ) {}

    async retireAgent(matricule: number): Promise<void> {
        await this.prisma.$transaction(async (tx) => {
            const existingAgent = await this.agentRepository.findByMatricule(
                matricule,
                tx,
            );
        
            await this.agentRepository.retireAgent(existingAgent.id, tx); 
        });
    }

}