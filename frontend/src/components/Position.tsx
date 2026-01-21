import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Card, Col, Container, Row } from 'react-bootstrap';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import {
    Candidate,
    getCandidates,
    getInterviewFlow,
    InterviewStep,
    updateCandidateStage
} from '../services/positionService';
import './Position.css';

const renderScoreDots = (score: number) => {
    const filled = Math.max(0, Math.min(5, Math.round(score)));
    return <span className="score-dots">{'●'.repeat(filled)}</span>;
};

const Position: React.FC = () => {
    const { positionId, id } = useParams<{ positionId?: string; id?: string }>();
    const navigate = useNavigate();

    const [positionName, setPositionName] = useState<string>('');
    const [interviewSteps, setInterviewSteps] = useState<InterviewStep[]>([]);
    const [candidates, setCandidates] = useState<Candidate[]>([]);
    const [previousCandidates, setPreviousCandidates] = useState<Candidate[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            const param = positionId ?? id;
            if (!param) return;
            const numericId = Number(param);
            if (Number.isNaN(numericId)) return;
            try {
                const [flowResponse, candidatesResponse] = await Promise.all([
                    getInterviewFlow(numericId),
                    getCandidates(numericId)
                ]);
                setPositionName(flowResponse.positionName);
                setInterviewSteps(flowResponse.interviewFlow.interviewSteps);
                setCandidates(candidatesResponse);
            } catch (error) {
                console.error('Error loading position data', error);
            }
        };

        fetchData();
    }, [positionId]);

    const sortedSteps = useMemo(
        () => [...interviewSteps].sort((a, b) => a.orderIndex - b.orderIndex),
        [interviewSteps]
    );

    const handleDragEnd = async (result: DropResult) => {
        const { destination, source, draggableId } = result;
        if (!destination) return;
        if (destination.droppableId === source.droppableId) return;

        const destinationStep = sortedSteps.find(
            (step) => step.id.toString() === destination.droppableId
        );
        if (!destinationStep) return;

        const movedCandidate = candidates.find((c) => c.fullName === draggableId);
        if (!movedCandidate || movedCandidate.id == null || movedCandidate.applicationId == null) {
            return;
        }

        setPreviousCandidates(candidates);

        const updatedCandidates = candidates.map((candidate) =>
            candidate.fullName === draggableId
                ? { ...candidate, currentInterviewStep: destinationStep.name }
                : candidate
        );
        setCandidates(updatedCandidates);

        try {
            await updateCandidateStage(
                movedCandidate.id,
                movedCandidate.applicationId,
                destinationStep.id
            );
        } catch (error: unknown) {
            setCandidates(previousCandidates);
            alert(error instanceof Error ? error.message : 'Error al actualizar candidato');
        }
    };

    return (
        <Container className="py-4">
            <Row className="align-items-center mb-4">
                <Col xs="auto">
                    <Button variant="link" onClick={() => navigate('/positions')}>
                        ← Volver
                    </Button>
                </Col>
                <Col className="text-center">
                    <h4 className="mb-0">{positionName || 'Cargando posición...'}</h4>
                </Col>
                <Col xs="auto" />
            </Row>

            <DragDropContext onDragEnd={handleDragEnd}>
                <div className="kanban-area">
                    <div className="kanban-row">
                        {sortedSteps.map((step) => (
                            <div key={step.id} className="kanban-column">
                                <div className="kanban-column-header">{step.name}</div>
                                <Droppable droppableId={step.id.toString()}>
                                    {(provided) => (
                                        <div
                                            className="kanban-cards"
                                            ref={provided.innerRef}
                                            {...provided.droppableProps}
                                        >
                                            {candidates
                                                .filter(
                                                    (candidate) =>
                                                        candidate.currentInterviewStep === step.name
                                                )
                                                .map((candidate, index) => (
                                                    <Draggable
                                                        key={candidate.fullName}
                                                        draggableId={candidate.fullName}
                                                        index={index}
                                                    >
                                                        {(dragProvided) => (
                                                            <div
                                                                ref={dragProvided.innerRef}
                                                                {...dragProvided.draggableProps}
                                                                {...dragProvided.dragHandleProps}
                                                            >
                                                                <Card className="kanban-card">
                                                                    <Card.Body>
                                                                        <Card.Title className="kanban-card-title">
                                                                            {candidate.fullName}
                                                                        </Card.Title>
                                                                        <div>
                                                                            {renderScoreDots(
                                                                                candidate.averageScore
                                                                            )}
                                                                        </div>
                                                                    </Card.Body>
                                                                </Card>
                                                            </div>
                                                        )}
                                                    </Draggable>
                                                ))}
                                            {provided.placeholder}
                                        </div>
                                    )}
                                </Droppable>
                            </div>
                        ))}
                    </div>
                </div>
            </DragDropContext>
        </Container>
    );
};

export default Position;
