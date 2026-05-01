import { GetStoriesByCategoryResponse, PostStoriesResponse, StoryCategoryDTO, RegionInfoResponse, DictionaryWordDTO, RegionDTO, StoriesCountResponse, SubmitQuizResultRequest, SubmitQuizResultResponse } from '../classes/dto.mjs';
import { ApiError } from '../classes/error.mjs';

const BACKEND_ORIGIN = import.meta.env.VITE_BACKEND_ORIGIN || `http://${window.location.hostname}:3001`;
const API_BASE_URL = `${BACKEND_ORIGIN}/api`;


export async function getStories(category) {
  const res = await fetch(`${API_BASE_URL}/stories?category=${encodeURIComponent(category)}`, {
    method: 'GET',
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new ApiError(errorData.error || res.statusText, res.status);
  }
  const data = await res.json();
  return data.map(regionData => new GetStoriesByCategoryResponse(regionData));
}

export async function getStoriesByRegion(region, category) {
  const res = await fetch(`${API_BASE_URL}/stories/region/${encodeURIComponent(region)}?category=${encodeURIComponent(category)}`, {
    method: 'GET',
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new ApiError(errorData.error || res.statusText, res.status);
  }
  const data = await res.json();
  return data.map(story => new StoryCategoryDTO(story));
}

export async function getStoryById(storyId) {
  const res = await fetch(`${API_BASE_URL}/stories/${storyId}`, {
    method: 'GET',
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new ApiError(errorData.error || res.statusText, res.status);
  }
  const data = await res.json();
  return new StoryCategoryDTO(data);
}

export async function getStoriesCount(category) {
  const res = await fetch(`${API_BASE_URL}/stories/count/${encodeURIComponent(category)}`, {
    method: 'GET',
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new ApiError(errorData.error || res.statusText, res.status);
  }
  const data = await res.json();
  return data.counts;
}


export async function createStory(formData, options = {}) {
  const { signal } = options;
  const res = await fetch(`${API_BASE_URL}/stories`, {
    method: 'POST',
    body: formData,
    signal,
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new ApiError(errorData.error || res.statusText, res.status);
  }
  const data = await res.json();
  return new PostStoriesResponse(data);
}

export async function getRegionInfo(region) {
  const res = await fetch(`${API_BASE_URL}/regions/${encodeURIComponent(region)}`, {
    method: 'GET',
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new ApiError(errorData.error || res.statusText, res.status);
  }
  const data = await res.json();
  return new RegionInfoResponse(data);
}

export async function getDictionaryWords(region) {
  const res = await fetch(`${API_BASE_URL}/dictionary/${encodeURIComponent(region)}`, {
    method: 'GET',
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new ApiError(errorData.error || res.statusText, res.status);
  }
  const data = await res.json();
  return data.map(w => new DictionaryWordDTO(w));
}

export async function getRegions() {
  const res = await fetch(`${API_BASE_URL}/regions`, {
    method: 'GET',
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new ApiError(errorData.error || res.statusText, res.status);
  }
  const data = await res.json();
  return data.map(r => new RegionDTO(r));
}

export async function submitQuizResults(storyId, score, totalQuizzes) {
  const requestData = new SubmitQuizResultRequest(score, totalQuizzes);
  
  const res = await fetch(`${API_BASE_URL}/stories/${storyId}/quiz-result`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestData),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new ApiError(errorData.error || res.statusText, res.status);
  }
  const data = await res.json();
  return new SubmitQuizResultResponse(data);
}

export async function getUserStories(userId) {
  const res = await fetch(`${API_BASE_URL}/users/${userId}/stories`, {
    method: 'GET',
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new ApiError(errorData.error || res.statusText, res.status);
  }
  const data = await res.json();
  return data.map(story => new StoryCategoryDTO(story));
}

export default {
  getStories,
  getStoriesByRegion,
  getStoryById,
  getStoriesCount,
  createStory,
  getRegionInfo,
  getDictionaryWords,
  getRegions,
  submitQuizResults,
  getUserStories
};
