/**
 * Response DTO for GET /api/stories?category={category}
 * Returns stories grouped by region
 */
export class GetStoriesByCategoryResponse {
  constructor(region, stories) {
    this.region = region;
    this.stories = stories.map(s => new StoryCategoryDTO(s));
  }
}

/**
 * Response DTO for POST /api/stories
 * Returns info about the created story
 */
export class PostStoriesResponse {
  constructor(storyId, quizIds, audioFile) {
    this.message = "Story created successfully";
    this.storyId = storyId;
    this.quizIds = quizIds;
    this.audioFile = audioFile;
  }
}

/**
 * DTO for Story with category and quiz data
 * Used in various API responses
 */
export class StoryCategoryDTO {
  constructor(s) {
    this.id = s.id;
    this.title = s.title;
    this.audio = s.audio;
    this.region = s.region;
    this.category = s.category;
    this.score = s.score;
    this.completed = s.completed;
    this.userID = s.userID;
    this.viewed = s.viewed;
    this.createdAt = s.createdAt;
    this.quiz = (s.quiz || []).map(q => new QuizDTO(q));
  }
}

/**
 * DTO for Quiz data
 */
export class QuizDTO {
  constructor(q) {
    this.id = q.id;
    this.question = q.question;
    this.option1 = q.option1;
    this.option2 = q.option2;
    this.option3 = q.option3;
    this.option4 = q.option4;
    this.correct = q.correct;
    this.hint = q.hint;
  }
}

/**
 * Request DTO for POST /api/stories
 * Data for creating a new story
 */
export class CreateStoryRequest {
  constructor(title, region, category, userID, audioFilename) {
    this.title = title;
    this.region = region;
    this.category = category;
    this.userID = parseInt(userID);
    this.audio = audioFilename;
    this.score = 0;
    this.completed = 0;
    this.viewed = 0;
  }
}

/**
 * Request DTO for Quiz questions when creating a story
 */
export class CreateQuizRequest {
  constructor(question, option1, option2, option3, option4, correct, hint) {
    this.question = question;
    this.option1 = option1;
    this.option2 = option2;
    this.option3 = option3;
    this.option4 = option4;
    this.correct = parseInt(correct);
    this.hint = hint;
  }
}

/**
 * Response DTO for GET /api/regions/:region
 */
export class RegionInfoResponse {
  constructor(region) {
    this.id = region.id;
    this.name = region.name;
    this.description = region.description;
  }
}

/**
 * Response DTO for GET /api/dictionary/:region
 */
export class DictionaryWordDTO {
  constructor(word) {
    this.id = word.id;
    this.word = word.word;
    this.translation = word.traduction; // DB column is 'traduction'
    this.region = word.region;
  }
}

/**
 * Response DTO for GET /api/regions
 */
export class RegionDTO {
  constructor(region) {
    this.id = region.id;
    this.name = region.name;
    this.description = region.description;
  }
}

/**
 * Response DTO for GET /api/stories/count/:category
 */
export class StoriesCountResponse {
  constructor(countMap) {
    // countMap is an object { region: count, ... }
    this.counts = countMap;
  }
}

/**
 * Request DTO for POST /api/stories/:storyId/quiz-result
 */
export class SubmitQuizResultRequest {
  constructor(score, totalQuizzes) {
    this.score = parseInt(score);
    this.totalQuizzes = parseInt(totalQuizzes);
  }
}

/**
 * Response DTO for POST /api/stories/:storyId/quiz-result
 */
export class SubmitQuizResultResponse {
  constructor(success, message, score, totalQuizzes, completed) {
    this.success = success;
    this.message = message;
    this.score = score;
    this.totalQuizzes = totalQuizzes;
    this.completed = completed;
  }
}
