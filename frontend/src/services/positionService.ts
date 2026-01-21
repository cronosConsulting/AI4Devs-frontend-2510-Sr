import axios from 'axios';

const BASE_URL = 'http://localhost:3010';

export interface InterviewStep {
    id: number;
    interviewFlowId: number;
    interviewTypeId: number;
    name: string;
    orderIndex: number;
}

export interface InterviewFlow {
    id: number;
    description: string;
    interviewSteps: InterviewStep[];
}

export interface GetInterviewFlowResponse {
    positionName: string;
    interviewFlow: InterviewFlow;
}

export interface Candidate {
    fullName: string;
    currentInterviewStep: string;
    averageScore: number;
    id?: number;
    applicationId?: number;
}

export type GetCandidatesResponse = Candidate[];

export interface UpdateCandidateStageRequest {
    applicationId: string;
    currentInterviewStep: string;
}

export interface ApplicationStage {
    id?: number;
    positionId: number;
    candidateId: number;
    applicationDate: string;
    currentInterviewStep: number;
    notes?: string | null;
}

export interface UpdateCandidateStageResponse {
    message: string;
    data: ApplicationStage;
}

const extractErrorMessage = (error: unknown, fallback: string) => {
    if (axios.isAxiosError(error)) {
        const data = (error as any).response?.data as { message?: string } | undefined;
        return data?.message || fallback;
    }
    return fallback;
};

export const getInterviewFlow = async (positionId: number): Promise<GetInterviewFlowResponse> => {
    try {
        const { data } = await axios.get(`${BASE_URL}/position/${positionId}/interviewflow`);
        const root = (data as any)?.interviewFlow ?? data;
        const flow = root?.interviewFlow ?? root;

        return {
            positionName: root?.positionName ?? flow?.description ?? 'Posición',
            interviewFlow: {
                id: flow?.id ?? 0,
                description: flow?.description ?? '',
                interviewSteps: flow?.interviewSteps ?? []
            }
        };
    } catch (error: unknown) {
        throw new Error(extractErrorMessage(error, 'Error al obtener el flujo de entrevistas'));
    }
};

export const getCandidates = async (positionId: number): Promise<GetCandidatesResponse> => {
    try {
        const { data } = await axios.get<GetCandidatesResponse>(`${BASE_URL}/position/${positionId}/candidates`);
        return data;
    } catch (error: unknown) {
        throw new Error(extractErrorMessage(error, 'Error al obtener candidatos'));
    }
};

export const updateCandidateStage = async (
    candidateId: number,
    applicationId: number,
    newInterviewStep: number
): Promise<UpdateCandidateStageResponse> => {
    const payload: UpdateCandidateStageRequest = {
        applicationId: applicationId.toString(),
        currentInterviewStep: newInterviewStep.toString()
    };

    try {
        const { data } = await axios.put<UpdateCandidateStageResponse>(
            `${BASE_URL}/candidates/${candidateId}`,
            payload
        );
        return data;
    } catch (error: unknown) {
        throw new Error(extractErrorMessage(error, 'Error al actualizar la etapa del candidato'));
    }
};
