import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, 'database/somenga.db');

let db;

export const initDB = async () => {
  try {
    db = await open({
      filename: DB_PATH,
      driver: sqlite3.Database
    });
    
    console.log('✅ Connessione al database SQLite stabilita');
    
    return db;
  } catch (error) {
    console.error('❌ Errore nella connessione al database:', error.message);
    throw error;
  }
};

export const getDB = () => {
  if (!db) {
    throw new Error('Database non inizializzato. Chiamare initDB() prima.');
  }
  return db;
};

export const executeQuery = async (sql, params = []) => {
  try {
    const result = await db.all(sql, params);
    return result;
  } catch (error) {
    console.error('Errore nell\'esecuzione della query:', error.message);
    throw error;
  }
};

export const executeRun = async (sql, params = []) => {
  try {
    const result = await db.run(sql, params);
    return result;
  } catch (error) {
    console.error('Errore nell\'esecuzione della query:', error.message);
    throw error;
  }
};

export const closeDB = async () => {
  if (db) {
    await db.close();
    console.log('🔌 Connessione database chiusa');
  }
};

// ========================================
// FUNZIONI DAO 
// ========================================


export const getStoriesByCategoria = async (categoria) => {
  try {
    const storieQuery = `
      SELECT DISTINCT region
      FROM Story 
      WHERE category = ?
      ORDER BY region
    `;
    
    const regioni = await executeQuery(storieQuery, [categoria]);
    
    const result = [];
    
    for (const regione of regioni) {
      const storieQuery = `
        SELECT id, title, audio, region, category, score, completed, userID, viewed, createdAt
        FROM Story 
        WHERE category = ? AND region = ?
        ORDER BY title
      `;
      
      const storie = await executeQuery(storieQuery, [categoria, regione.region]);
      
      // Per ogni storia, recupera i quiz associati
      for (const storia of storie) {
        const quizQuery = `
          SELECT id, story, question, option1, option2, option3, option4, correct, hint
          FROM Quiz
          WHERE story = ?
          ORDER BY id
        `;
        
        storia.quiz = await executeQuery(quizQuery, [storia.id]);
      }
      
      result.push({
        region: regione.region,
        stories: storie
      });
    }
    
    return result;
  } catch (error) {
    throw error;
  }
};

export const getStoriesByRegion = async (region, categoria) => {
  try {
    const storieQuery = `
      SELECT id, title, audio, region, category, score, completed, userID, viewed, createdAt
      FROM Story 
      WHERE region = ? AND category = ?
      ORDER BY title
    `;
    
    const storie = await executeQuery(storieQuery, [region, categoria]);
    
    // Per ogni storia, recupera i quiz associati
    for (const storia of storie) {
      const quizQuery = `
        SELECT id, story, question, option1, option2, option3, option4, correct, hint
        FROM Quiz
        WHERE story = ?
        ORDER BY id
      `;
      
      storia.quiz = await executeQuery(quizQuery, [storia.id]);
    }
    
    return storie;
  } catch (error) {
    throw error;
  }
};

export const getStoryById = async (storyId) => {
  try {
    const storyQuery = `
      SELECT id, title, audio, region, category, score, completed, userID, viewed, createdAt
      FROM Story 
      WHERE id = ?
    `;
    
    const stories = await executeQuery(storyQuery, [storyId]);
    
    if (stories.length === 0) {
      return null;
    }
    
    const story = stories[0];
    
    // Recupera i quiz associati
    const quizQuery = `
      SELECT id, story, question, option1, option2, option3, option4, correct, hint
      FROM Quiz
      WHERE story = ?
      ORDER BY id
    `;
    
    story.quiz = await executeQuery(quizQuery, [story.id]);
    
    return story;
  } catch (error) {
    throw error;
  }
};

export const updateStoryViewed = async (storyId) => {
  try {
    const updateQuery = `
      UPDATE Story 
      SET viewed = 1 
      WHERE id = ? AND viewed = 0
    `;
    
    const result = await executeRun(updateQuery, [storyId]);
    return result.changes > 0;
  } catch (error) {
    throw error;
  }
};

export const getStoriesCountByRegion = async (categoria) => {
  try {
    const countQuery = `
      SELECT region, COUNT(*) as count
      FROM Story
      WHERE category = ?
      GROUP BY region
      ORDER BY region
    `;
    
    const results = await executeQuery(countQuery, [categoria]);
    
    // Convert to object mapping region -> count
    const countMap = {};
    results.forEach(row => {
      countMap[row.region] = row.count;
    });
    
    return countMap;
  } catch (error) {
    throw error;
  }
};


export const createStoria = async (storiaData) => {
  try {
    const { title, audio, region, category, score = 0, completed = 0, userID, viewed = 0 } = storiaData;
    const createdAt = new Date().toISOString();
    
    const insertQuery = `
      INSERT INTO Story (title, audio, region, category, score, completed, userID, viewed, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const result = await executeRun(insertQuery, [
      title, audio, region, category, score, completed, userID, viewed, createdAt
    ]);
    
    return result.lastID;
  } catch (error) {
    throw error;
  }
};


export const createQuiz = async (quizData) => {
  try {
    const { story, question, option1, option2, option3, option4, correct, hint } = quizData;
    
    const insertQuery = `
      INSERT INTO Quiz (story, question, option1, option2, option3, option4, correct, hint)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const result = await executeRun(insertQuery, [
      story, question, option1, option2, option3, option4, correct, hint
    ]);
    
    return result.lastID;
  } catch (error) {
    throw error;
  }
};


export const createStoriaWithQuiz = async (storiaData, quizData) => {
  try {
    // Inizia la transazione
    await db.run('BEGIN TRANSACTION');
    
    // Crea la storia
    const storiaId = await createStoria(storiaData);
    
    // Crea i quiz associati
    const quizIds = [];
    for (const quiz of quizData) {
      const quizId = await createQuiz({
        ...quiz,
        story: storiaId
      });
      quizIds.push(quizId);
    }
    
    // Commit della transazione
    await db.run('COMMIT');
    
    return {
      storiaId,
      quizIds
    };
  } catch (error) {
    // Rollback in caso di errore
    await db.run('ROLLBACK');
    throw error;
  }
};

// Get region info by name
export const getRegionByName = async (regionName) => {
  const sql = `
    SELECT id, name, description
    FROM Region
    WHERE name = ?
  `;
  
  const result = await executeQuery(sql, [regionName]);
  return result[0] || null;
};

// Get dictionary words by region
export const getDictionaryByRegion = async (regionName) => {
  const sql = `
    SELECT id, word, region, traduction
    FROM Dictionary
    WHERE region = ?
    ORDER BY word ASC
  `;
  
  const result = await executeQuery(sql, [regionName]);
  return result;
};

// Get all regions
export const getAllRegions = async () => {
  const sql = `
    SELECT name
    FROM Region
    ORDER BY name ASC
  `;
  const result = await executeQuery(sql);
  return result;
};

// Update quiz score and mark story as completed
export const updateStoryQuizResult = async (storyId, score, totalQuizzes) => {
  try {
    // First, get current story status
    const getQuery = `
      SELECT completed, score 
      FROM Story 
      WHERE id = ?
    `;
    const currentStory = await executeQuery(getQuery, [storyId]);
    
    if (!currentStory || currentStory.length === 0) {
      return false;
    }
    
    const { completed, score: currentScore } = currentStory[0];
    
    // If not completed, mark as completed and save score
    if (completed === 0) {
      const updateQuery = `
        UPDATE Story 
        SET score = ?, completed = 1 
        WHERE id = ?
      `;
      const result = await executeRun(updateQuery, [score, storyId]);
      return result.changes > 0;
    }
    
    // If already completed, update score only if new score is better
    if (score > currentScore) {
      const updateQuery = `
        UPDATE Story 
        SET score = ? 
        WHERE id = ?
      `;
      const result = await executeRun(updateQuery, [score, storyId]);
      return result.changes > 0;
    }
    
    // Score not better, no update needed but return success
    return true;
  } catch (error) {
    throw error;
  }
};

// Get stories uploaded by a specific user
export const getStoriesByUserId = async (userId) => {
  try {
    const storieQuery = `
      SELECT id, title, audio, region, category, score, completed, userID, viewed, createdAt
      FROM Story 
      WHERE userID = ?
      ORDER BY createdAt DESC
    `;
    
    const storie = await executeQuery(storieQuery, [userId]);
    
    // Per ogni storia, recupera i quiz associati
    for (const storia of storie) {
      const quizQuery = `
        SELECT id, story, question, option1, option2, option3, option4, correct, hint
        FROM Quiz
        WHERE story = ?
        ORDER BY id
      `;
      
      storia.quiz = await executeQuery(quizQuery, [storia.id]);
    }
    
    return storie;
  } catch (error) {
    throw error;
  }
};