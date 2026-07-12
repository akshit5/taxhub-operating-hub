// TaxHub Search Engine — TF-IDF based German text search with umlaut handling

class TaxSearchEngine {
  constructor(knowledgeBase) {
    this.documents = knowledgeBase;
    this.invertedIndex = {};
    this.documentFrequency = {};
    this.documentLengths = {};
    this.avgDocLength = 0;
    this.totalDocuments = knowledgeBase.length;
    
    // German stop words
    this.stopWords = new Set([
      'der', 'die', 'das', 'ein', 'eine', 'einer', 'eines', 'einem', 'einen',
      'und', 'oder', 'aber', 'nicht', 'ist', 'sind', 'war', 'wird', 'werden',
      'hat', 'haben', 'kann', 'können', 'muss', 'müssen', 'soll', 'sollen',
      'von', 'zu', 'mit', 'auf', 'für', 'in', 'an', 'bei', 'nach', 'über',
      'unter', 'vor', 'zwischen', 'durch', 'um', 'aus', 'als', 'wie', 'wenn',
      'auch', 'noch', 'nur', 'schon', 'so', 'da', 'dann', 'es', 'er', 'sie',
      'wir', 'ihr', 'man', 'sich', 'dem', 'den', 'des', 'im', 'am', 'zum',
      'zur', 'vom', 'ins', 'ans', 'was', 'wer', 'wo', 'wie', 'dass', 'ob',
      'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
      'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
      'should', 'may', 'might', 'shall', 'can', 'of', 'to', 'in', 'for',
      'on', 'with', 'at', 'by', 'from', 'as', 'into', 'through', 'during',
      'before', 'after', 'above', 'below', 'between', 'and', 'but', 'or',
      'not', 'no', 'all', 'each', 'every', 'both', 'few', 'more', 'most',
      'other', 'some', 'such', 'than', 'too', 'very', 'just', 'if', 'this',
      'that', 'these', 'those', 'it', 'its', 'he', 'she', 'they', 'we',
      'his', 'her', 'their', 'our', 'my', 'your', 'which', 'who', 'whom'
    ]);

    // Common German suffix patterns for basic stemming
    this.suffixes = ['ung', 'ungen', 'heit', 'keit', 'lich', 'isch', 'ern', 'ens', 'ten', 'tes', 'ter', 'tem', 'es', 'en', 'er', 'em', 'st', 'nd', 'ig'];
    
    this.buildIndex();
  }

  // Normalize German text: handle umlauts, lowercase, tokenize
  normalizeText(text) {
    if (!text) return '';
    return text.toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/§/g, 'paragraph ')
      .replace(/€/g, 'euro ')
      .replace(/%/g, ' prozent ')
      .replace(/[^\w\s\d-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Basic German stemming
  stem(word) {
    if (word.length < 4) return word;
    for (const suffix of this.suffixes) {
      if (word.endsWith(suffix) && word.length - suffix.length >= 3) {
        return word.slice(0, -suffix.length);
      }
    }
    return word;
  }

  // Tokenize text into meaningful terms
  tokenize(text) {
    const normalized = this.normalizeText(text);
    const words = normalized.split(/\s+/).filter(w => w.length > 1);
    const tokens = [];
    
    for (const word of words) {
      if (!this.stopWords.has(word)) {
        tokens.push(word);
        // Also add stemmed version
        const stemmed = this.stem(word);
        if (stemmed !== word && stemmed.length > 2) {
          tokens.push(stemmed);
        }
      }
    }
    
    return tokens;
  }

  // Build the inverted index from all documents
  buildIndex() {
    let totalLength = 0;
    
    for (const doc of this.documents) {
      // Combine all searchable fields with different weights
      const titleText = (doc.title || '') + ' ' + (doc.title || '') + ' ' + (doc.title || ''); // 3x weight
      const tagText = (doc.tags || []).join(' ') + ' ' + (doc.tags || []).join(' '); // 2x weight
      const fullText = titleText + ' ' + tagText + ' ' + (doc.content || '') + ' ' + (doc.category || '') + ' ' + (doc.source || '');
      
      const tokens = this.tokenize(fullText);
      this.documentLengths[doc.id] = tokens.length;
      totalLength += tokens.length;
      
      // Count term frequencies
      const termFreqs = {};
      for (const token of tokens) {
        termFreqs[token] = (termFreqs[token] || 0) + 1;
      }
      
      // Update inverted index
      for (const [term, freq] of Object.entries(termFreqs)) {
        if (!this.invertedIndex[term]) {
          this.invertedIndex[term] = {};
        }
        this.invertedIndex[term][doc.id] = freq;
        
        // Update document frequency
        if (!this.documentFrequency[term]) {
          this.documentFrequency[term] = 0;
        }
        // Only count once per document
        if (!this.invertedIndex[term][doc.id + '_counted']) {
          this.documentFrequency[term]++;
          this.invertedIndex[term][doc.id + '_counted'] = true;
        }
      }
    }
    
    this.avgDocLength = totalLength / this.totalDocuments;
  }

  // Calculate BM25 score (enhanced TF-IDF)
  bm25Score(termFreq, docLength, docFreq) {
    const k1 = 1.5;
    const b = 0.75;
    
    // IDF component
    const idf = Math.log((this.totalDocuments - docFreq + 0.5) / (docFreq + 0.5) + 1);
    
    // TF component with length normalization
    const tf = (termFreq * (k1 + 1)) / (termFreq + k1 * (1 - b + b * (docLength / this.avgDocLength)));
    
    return idf * tf;
  }

  // Search the knowledge base
  search(query, topN = 5) {
    const queryTokens = this.tokenize(query);
    
    if (queryTokens.length === 0) {
      return [];
    }
    
    const scores = {};
    const matchedTerms = {};
    
    for (const token of queryTokens) {
      // Exact match
      if (this.invertedIndex[token]) {
        for (const [key, freq] of Object.entries(this.invertedIndex[token])) {
          if (key.endsWith('_counted')) continue;
          const docId = key;
          const docLength = this.documentLengths[docId] || this.avgDocLength;
          const docFreq = this.documentFrequency[token] || 1;
          const score = this.bm25Score(freq, docLength, docFreq);
          
          scores[docId] = (scores[docId] || 0) + score;
          if (!matchedTerms[docId]) matchedTerms[docId] = new Set();
          matchedTerms[docId].add(token);
        }
      }
      
      // Partial match (prefix matching)
      for (const indexTerm of Object.keys(this.invertedIndex)) {
        if (indexTerm.startsWith(token) && indexTerm !== token && token.length >= 3) {
          for (const [key, freq] of Object.entries(this.invertedIndex[indexTerm])) {
            if (key.endsWith('_counted')) continue;
            const docId = key;
            const docLength = this.documentLengths[docId] || this.avgDocLength;
            const docFreq = this.documentFrequency[indexTerm] || 1;
            const score = this.bm25Score(freq, docLength, docFreq) * 0.6; // Partial match penalty
            
            scores[docId] = (scores[docId] || 0) + score;
            if (!matchedTerms[docId]) matchedTerms[docId] = new Set();
            matchedTerms[docId].add(indexTerm);
          }
        }
      }
    }
    
    // Boost for multi-term matches (documents matching more query terms get a bonus)
    for (const docId of Object.keys(scores)) {
      const termsMatched = matchedTerms[docId] ? matchedTerms[docId].size : 0;
      const termCoverage = termsMatched / queryTokens.length;
      scores[docId] *= (1 + termCoverage * 0.5); // Up to 50% boost for full coverage
    }
    
    // Sort by score and return top N
    const results = Object.entries(scores)
      .sort(([, a], [, b]) => b - a)
      .slice(0, topN)
      .map(([docId, score]) => {
        const doc = this.documents.find(d => d.id === docId);
        const maxScore = Object.values(scores)[0] || 1;
        const relevance = Math.min(0.99, score / (maxScore * 1.1)); // Normalize to 0-1
        return {
          ...doc,
          score: score,
          relevance: relevance,
          matchedTerms: matchedTerms[docId] ? Array.from(matchedTerms[docId]) : []
        };
      });
    
    return results;
  }

  // Get suggested questions based on categories
  getSuggestedQuestions() {
    return [
      "What are the filing deadlines for Steuerberater in 2025/2026?",
      "How does the Homeoffice-Pauschale work?",
      "What are the VAT rates in Germany (19% vs 7%)?",
      "Explain the Kleinunternehmerregelung and its thresholds",
      "What is the Pendlerpauschale and how much can I deduct?",
      "GmbH vs Einzelunternehmen — which is better for taxes?",
      "What are the requirements for e-invoicing (XRechnung)?",
      "How does the Abgeltungsteuer on capital gains work?",
      "What happens during a Betriebsprüfung (tax audit)?",
      "What are the Steuerklassen and how do they affect withholding?",
      "Explain Werbungskosten for employees",
      "What are the GoBD compliance requirements?",
    ];
  }

  // Get related documents for a given document
  getRelated(docId, topN = 3) {
    const doc = this.documents.find(d => d.id === docId);
    if (!doc) return [];
    
    const searchText = doc.tags.join(' ') + ' ' + doc.category;
    const results = this.search(searchText, topN + 1);
    return results.filter(r => r.id !== docId).slice(0, topN);
  }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TaxSearchEngine };
}
