
import api from "./axios";

type GetTracksParams = {
 
};

type SearchTracksParams = {

};

export async function getTracks(
  params: GetTracksParams = {},
): Promise {
  const page = params.page ?? 1;
  const limit = params.limit ?? 20;

  const response = await api.get(, {
    params: { page, limit },
    headers: params.token
      ? { Authorization: `Bearer ${params.token}` }
      : undefined,
  });

  return response.data;
}

export async function getTrackById(
  id: string,
  token?: string | null,
): Promise {
  const response = await api.get(, {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });

  return response.data;
}

export async function searchTracks(
  params: SearchTracksParams,
): Promise {
  const q = params.q.trim();
  const page = params.page ?? 1;
  const limit = params.limit ?? 20;

  if (!q) {
    return {
      data: [],
      page,
      limit,
      total: 0,
      totalPages: 0,
    };
  }

  const response = await api.get(, {
    params: { q, page, limit },
    headers: params.token
      ? { Authorization: `Bearer ${params.token}` }
      : undefined,
  });

  return response.data;
}
