// TaxHub — Main Application Logic
// Handles Knowledge Q&A, Client Intake, and Dashboard

document.addEventListener('DOMContentLoaded', () => {
  // Initialize search engine
  const searchEngine = new TaxSearchEngine(KNOWLEDGE_BASE);
  
  // State
  const state = {
    currentTab: 'knowledge',
    intakeStep: 0,
    chatHistory: [],
    intakeData: {},
    selectedServices: new Set(),
    queryCount: parseInt(localStorage.getItem('taxhub_queries') || '0'),
    intakeCount: parseInt(localStorage.getItem('taxhub_intakes') || '0'),
  };

  // ═══════════════════════════════════════════
  // TAB NAVIGATION
  // ═══════════════════════════════════════════
  
  function switchTab(tabId) {
    state.currentTab = tabId;
    
    // Update nav tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.tab === tabId);
    });
    
    // Update content
    document.querySelectorAll('.tab-content').forEach(content => {
      content.classList.toggle('active', content.id === `tab-${tabId}`);
    });

    // Focus input if switching to knowledge tab
    if (tabId === 'knowledge') {
      setTimeout(() => {
        const input = document.getElementById('chat-input');
        if (input) input.focus();
      }, 300);
    }
  }

  // Attach tab click handlers
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  // ═══════════════════════════════════════════
  // KNOWLEDGE Q&A
  // ═══════════════════════════════════════════

  const chatArea = document.getElementById('chat-area');
  const chatInput = document.getElementById('chat-input');
  const sendBtn = document.getElementById('send-btn');

  // Render suggested questions
  function renderSuggestions() {
    const container = document.getElementById('suggestions');
    const questions = searchEngine.getSuggestedQuestions();
    
    // Show 6 random suggestions
    const shuffled = questions.sort(() => 0.5 - Math.random()).slice(0, 6);
    
    container.innerHTML = shuffled.map(q => 
      `<button class="suggestion-chip" onclick="askQuestion('${q.replace(/'/g, "\\'")}')">${q}</button>`
    ).join('');
  }

  // Ask a question (from suggestion chip)
  window.askQuestion = function(question) {
    chatInput.value = question;
    handleQuery();
    // Hide suggestions after first use
    document.getElementById('suggestions').style.display = 'none';
  };

  // Handle query submission
  function handleQuery() {
    const query = chatInput.value.trim();
    if (!query) return;

    // Add user message
    addChatMessage('user', query);
    chatInput.value = '';
    
    // Hide suggestions
    const suggestionsEl = document.getElementById('suggestions');
    if (suggestionsEl) suggestionsEl.style.display = 'none';
    
    // Show typing indicator
    const typingId = showTyping();

    // Simulate processing delay for realism
    setTimeout(() => {
      removeTyping(typingId);
      
      // Search knowledge base
      const results = searchEngine.search(query, 3);
      
      if (results.length > 0 && results[0].score > 0.5) {
        // Build response
        const response = buildResponse(query, results);
        addChatMessage('assistant', response, results);
      } else {
        addChatMessage('assistant', `I couldn't find a strong match for your question in the knowledge base. Here are some things I can help with:\n\n• German income tax (Einkommensteuer) — deductions, rates, filing\n• VAT/Umsatzsteuer — rates, Kleinunternehmer, invoicing\n• Corporate tax (Körperschaftsteuer) — GmbH taxation\n• Filing deadlines and penalties\n• E-invoicing requirements\n• Steuerberater practice management\n\nTry rephrasing your question or ask about a specific tax topic.`);
      }
      
      // Update stats
      state.queryCount++;
      localStorage.setItem('taxhub_queries', state.queryCount.toString());
      updateDashboardStats();
      
    }, 800 + Math.random() * 600);
  }

  // Build a natural response from search results
  function buildResponse(query, results) {
    const topResult = results[0];
    
    // Truncate long content for chat display
    let content = topResult.content;
    if (content.length > 1200) {
      content = content.substring(0, 1200) + '...';
    }
    
    return content;
  }

  // Add message to chat
  function addChatMessage(role, content, results = null) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-message ${role}`;
    
    const avatar = role === 'assistant' ? '🧠' : '👤';
    
    let html = `
      <div class="message-avatar">${avatar}</div>
      <div class="message-bubble">
    `;
    
    if (role === 'assistant' && results && results.length > 0) {
      const top = results[0];
      const relevancePercent = Math.round(Math.min(98, (top.score / (top.score + 2)) * 100));
      
      html += `
        <div class="result-card">
          <div class="result-card-header">
            <span class="result-category">${top.category}</span>
            <span class="result-title">${top.title}</span>
          </div>
          <div class="result-content">${formatContent(content)}</div>
          <div class="result-sources">
            <span class="label">📎 Sources:</span>
            ${results.slice(0, 3).map(r => 
              `<span class="source-citation">${r.source}</span>`
            ).join('')}
          </div>
          <div class="confidence-bar">
            <span class="bar-label">Relevance</span>
            <div class="bar-track">
              <div class="bar-fill" style="width: ${relevancePercent}%"></div>
            </div>
            <span class="bar-label">${relevancePercent}%</span>
          </div>
        </div>
      `;
      
      // Add follow-up suggestions
      const related = searchEngine.getRelated(top.id, 3);
      if (related.length > 0) {
        html += `
          <div class="follow-ups">
            ${related.map(r => 
              `<button class="follow-up-chip" onclick="askQuestion('${r.title.replace(/'/g, "\\'")}')">${r.title.split(' — ')[0]}</button>`
            ).join('')}
          </div>
        `;
      }
      
      // If more results, show them collapsed
      if (results.length > 1) {
        html += `<div style="margin-top: 12px; font-size: 0.8rem; color: var(--text-muted);">
          📚 ${results.length - 1} more related entries found. Ask a follow-up to dive deeper.
        </div>`;
      }
    } else {
      html += formatContent(content);
    }
    
    html += `</div>`;
    msgDiv.innerHTML = html;
    
    chatArea.appendChild(msgDiv);
    chatArea.scrollTop = chatArea.scrollHeight;
    
    // Save to history
    state.chatHistory.push({ role, content, timestamp: new Date() });
  }

  // Format content text (basic markdown-like formatting)
  function formatContent(text) {
    return text
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n• /g, '</p><ul><li>')
      .replace(/\n\* /g, '</p><ul><li>')
      .replace(/• /g, '<li>')
      .replace(/\n(\d+)\. /g, '</p><ol><li>')
      .replace(/\n/g, '<br>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`(.+?)`/g, '<code style="background:rgba(102,126,234,0.1);padding:1px 6px;border-radius:4px;font-size:0.85em;">$1</code>');
  }

  // Show typing indicator
  function showTyping() {
    const id = 'typing-' + Date.now();
    const div = document.createElement('div');
    div.id = id;
    div.className = 'chat-message assistant';
    div.innerHTML = `
      <div class="message-avatar" style="background: var(--gradient-primary); box-shadow: 0 0 16px rgba(102, 126, 234, 0.3);">🧠</div>
      <div class="message-bubble">
        <div class="typing-indicator">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
      </div>
    `;
    chatArea.appendChild(div);
    chatArea.scrollTop = chatArea.scrollHeight;
    return id;
  }

  function removeTyping(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  }

  // Input handlers
  sendBtn.addEventListener('click', handleQuery);
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleQuery();
    }
  });

  // ═══════════════════════════════════════════
  // CLIENT INTAKE
  // ═══════════════════════════════════════════
  
  const intakeSteps = ['personal', 'tax-details', 'documents', 'review'];
  
  function updateIntakeStep(step) {
    state.intakeStep = step;
    
    // Update progress
    document.querySelectorAll('.progress-step').forEach((el, i) => {
      el.classList.remove('active', 'completed');
      if (i < step) el.classList.add('completed');
      if (i === step) el.classList.add('active');
    });
    
    // Update form steps
    document.querySelectorAll('.form-step').forEach((el, i) => {
      el.classList.toggle('active', i === step);
    });
    
    // If review step, generate summary
    if (step === 3) {
      generateIntakeSummary();
    }
  }

  // Navigation buttons
  window.intakeNext = function() {
    if (state.intakeStep < intakeSteps.length - 1) {
      collectFormData();
      updateIntakeStep(state.intakeStep + 1);
    }
  };

  window.intakePrev = function() {
    if (state.intakeStep > 0) {
      updateIntakeStep(state.intakeStep - 1);
    }
  };

  // Collect form data from current step
  function collectFormData() {
    const currentStep = document.querySelector('.form-step.active');
    if (!currentStep) return;
    
    currentStep.querySelectorAll('input, select, textarea').forEach(field => {
      if (field.name) {
        state.intakeData[field.name] = field.value;
      }
    });
    
    // Collect selected services
    state.intakeData.services = Array.from(state.selectedServices);
  }

  // Toggle service selection
  window.toggleService = function(btn, service) {
    btn.classList.toggle('selected');
    if (state.selectedServices.has(service)) {
      state.selectedServices.delete(service);
    } else {
      state.selectedServices.add(service);
    }
  };

  // Generate intake summary
  function generateIntakeSummary() {
    collectFormData();
    const d = state.intakeData;
    
    const summaryHtml = `
      <div class="intake-summary">
        <div class="summary-section">
          <h4>👤 Client Information</h4>
          <div class="summary-row"><span class="label">Name</span><span class="value">${d.firstName || '-'} ${d.lastName || '-'}</span></div>
          <div class="summary-row"><span class="label">Email</span><span class="value">${d.email || '-'}</span></div>
          <div class="summary-row"><span class="label">Phone</span><span class="value">${d.phone || '-'}</span></div>
          <div class="summary-row"><span class="label">Client Type</span><span class="value">${d.clientType || '-'}</span></div>
        </div>
        <div class="summary-section">
          <h4>📋 Tax Details</h4>
          <div class="summary-row"><span class="label">Steuer-ID</span><span class="value">${d.steuerId || '-'}</span></div>
          <div class="summary-row"><span class="label">Tax Year</span><span class="value">${d.taxYear || '-'}</span></div>
          <div class="summary-row"><span class="label">Inquiry Type</span><span class="value">${d.inquiryType || '-'}</span></div>
          <div class="summary-row"><span class="label">Services</span><span class="value">${(d.services || []).join(', ') || '-'}</span></div>
          <div class="summary-row"><span class="label">Urgency</span><span class="value">${d.urgency || '-'}</span></div>
        </div>
        <div class="summary-section">
          <h4>📝 Additional Notes</h4>
          <div style="font-size:0.85rem;color:var(--text-secondary);line-height:1.6;">
            ${d.notes || 'No additional notes provided.'}
          </div>
        </div>
      </div>
    `;
    
    document.getElementById('intake-summary-content').innerHTML = summaryHtml;
    
    // Generate draft email
    generateDraftEmail(d);
  }

  // Generate draft welcome email
  function generateDraftEmail(data) {
    const name = `${data.firstName || 'Client'} ${data.lastName || ''}`.trim();
    const services = (data.services || []).join(', ') || 'tax advisory services';
    const urgency = data.urgency || 'Normal';
    
    const documentsNeeded = getRequiredDocuments(data.inquiryType, data.clientType);
    
    const emailContent = `
      <div class="email-draft">
        <div class="email-field">To: ${data.email || '[client email]'}</div>
        <div class="email-field">Subject: Welcome to [Your Firm] — Next Steps for Your ${data.inquiryType || 'Tax'} Matter</div>
        <div class="email-body">Dear ${name},

Thank you for reaching out to our practice. We are pleased to assist you with your ${services} needs.

Based on your inquiry (${data.inquiryType || 'General Tax Advisory'}), here is what we need to get started:

<strong>Required Documents:</strong>
${documentsNeeded.map(doc => `☐ ${doc}`).join('\n')}

<strong>Next Steps:</strong>
1. Please gather the documents listed above
2. Upload them to our secure portal or bring them to your appointment
3. We will review your case and prepare an initial assessment

${urgency === 'Urgent' ? '⚠️ Given the urgency of your matter, we will prioritize your case. Please submit documents at your earliest convenience.\n' : ''}Your estimated timeline: ${getTimeline(urgency)}

If you have any questions, don't hesitate to reach out. We look forward to working with you.

Best regards,
[Steuerberater Name]
[Your Firm Name]
Steuerberater | Member of Steuerberaterkammer [Region]</div>
      </div>
    `;
    
    document.getElementById('draft-email-content').innerHTML = emailContent;
  }

  // Get required documents based on inquiry type
  function getRequiredDocuments(inquiryType, clientType) {
    const baseDocs = [
      'Valid photo ID (Personalausweis/Reisepass)',
      'Steuer-Identifikationsnummer',
      'Current Steuernummer (if available)',
      'Bank details (IBAN)'
    ];
    
    const typeSpecific = {
      'Einkommensteuer': [
        'Lohnsteuerbescheinigung(en) from all employers',
        'Rental income statements (Mietverträge, Nebenkostenabrechnungen)',
        'Insurance contribution certificates (Vorsorgeaufwendungen)',
        'Receipts for Werbungskosten (commuting, home office, work equipment)',
        'Donation receipts (Spendenbescheinigungen)',
        'Childcare cost receipts',
        'Craftsman/household service invoices (§35a EStG)'
      ],
      'Buchführung': [
        'Bank statements for all business accounts',
        'All incoming and outgoing invoices',
        'Cash register records (Kassenberichte)',
        'Payroll records (if employees)',
        'Loan/credit agreements',
        'Lease/rental agreements'
      ],
      'Jahresabschluss': [
        'Complete bookkeeping for the year',
        'Inventory lists (Inventurlisten)',
        'Fixed asset register (Anlagenverzeichnis)',
        'Outstanding receivables and payables',
        'Bank confirmations (Bankbestätigungen)',
        'Insurance policies'
      ],
      'Unternehmensgründung': [
        'Business plan or concept description',
        'Gesellschaftsvertrag (for GmbH/UG)',
        'Gewerbeanmeldung (if applicable)',
        'Planned business address',
        'Estimated revenue and expense projections'
      ],
      'Umsatzsteuer': [
        'All sales invoices for the period',
        'All purchase invoices with VAT',
        'Intra-Community transaction records',
        'Import/export documentation',
        'Prior USt-Voranmeldungen'
      ]
    };
    
    return [...baseDocs, ...(typeSpecific[inquiryType] || typeSpecific['Einkommensteuer'])];
  }

  // Get timeline based on urgency
  function getTimeline(urgency) {
    switch(urgency) {
      case 'Urgent': return '2-3 business days for initial review';
      case 'High': return '5-7 business days for initial review';
      case 'Normal': return '10-14 business days for initial review';
      case 'Low': return 'Within 3-4 weeks';
      default: return '10-14 business days';
    }
  }

  // Submit intake
  window.submitIntake = function() {
    collectFormData();
    state.intakeCount++;
    localStorage.setItem('taxhub_intakes', state.intakeCount.toString());
    updateDashboardStats();
    
    // Show success message
    const reviewStep = document.querySelector('.form-step:last-child');
    const successHtml = `
      <div style="text-align:center;padding:3rem 2rem;">
        <div style="font-size:3rem;margin-bottom:1rem;">✅</div>
        <h3 style="font-size:1.25rem;font-weight:700;margin-bottom:0.5rem;">Intake Submitted Successfully</h3>
        <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:1.5rem;">
          The client intake for ${state.intakeData.firstName || ''} ${state.intakeData.lastName || ''} has been recorded.
          The draft welcome email is ready for review.
        </p>
        <button class="btn btn-primary" onclick="resetIntake()">
          ➕ New Intake
        </button>
      </div>
    `;
    reviewStep.innerHTML = successHtml;
    
    // Update progress to show all complete
    document.querySelectorAll('.progress-step').forEach(el => {
      el.classList.add('completed');
      el.classList.remove('active');
    });

    // Add to activity
    addActivity('intake', `New client intake: <strong>${state.intakeData.firstName || ''} ${state.intakeData.lastName || ''}</strong> — ${state.intakeData.inquiryType || 'General'}`);
  };

  // Reset intake form
  window.resetIntake = function() {
    state.intakeStep = 0;
    state.intakeData = {};
    state.selectedServices.clear();
    
    // Rebuild the form
    location.reload(); // Simple reset
  };

  // ═══════════════════════════════════════════
  // DASHBOARD
  // ═══════════════════════════════════════════

  function updateDashboardStats() {
    const queryCountEl = document.getElementById('stat-queries');
    const intakeCountEl = document.getElementById('stat-intakes');
    
    if (queryCountEl) queryCountEl.textContent = state.queryCount;
    if (intakeCountEl) intakeCountEl.textContent = state.intakeCount;
  }

  // Calculate deadline countdowns
  function updateDeadlines() {
    const now = new Date();
    const deadlines = [
      { 
        title: 'USt-VA / LSt-Anmeldung — July 2026', 
        date: new Date('2026-08-10'), 
        type: 'recurring' 
      },
      { 
        title: 'Tax Year 2025 (unadvised) — ESt, KSt, GewSt, USt', 
        date: new Date('2026-07-31'), 
        type: 'annual' 
      },
      { 
        title: 'Tax Year 2024 (with StB) — ESt, KSt, GewSt, USt', 
        date: new Date('2026-04-30'), 
        type: 'annual' 
      },
      { 
        title: 'USt-VA / LSt-Anmeldung — August 2026', 
        date: new Date('2026-09-10'), 
        type: 'recurring' 
      },
      { 
        title: 'Tax Year 2025 (with StB) — ESt, KSt, GewSt, USt', 
        date: new Date('2027-03-01'), 
        type: 'annual' 
      }
    ];

    const container = document.getElementById('deadline-list');
    if (!container) return;

    container.innerHTML = deadlines
      .sort((a, b) => a.date - b.date)
      .map(d => {
        const daysLeft = Math.ceil((d.date - now) / (1000 * 60 * 60 * 24));
        let status, statusClass;
        
        if (daysLeft < 0) {
          status = 'Overdue!';
          statusClass = 'urgent';
        } else if (daysLeft <= 14) {
          status = `${daysLeft}d left`;
          statusClass = 'urgent';
        } else if (daysLeft <= 60) {
          status = `${daysLeft}d left`;
          statusClass = 'warning';
        } else {
          status = `${daysLeft}d left`;
          statusClass = 'ok';
        }

        return `
          <div class="deadline-item">
            <div class="deadline-dot ${statusClass}"></div>
            <div class="deadline-info">
              <div class="deadline-title">${d.title}</div>
              <div class="deadline-date">${d.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
            </div>
            <span class="deadline-countdown ${statusClass}">${status}</span>
          </div>
        `;
      }).join('');
  }

  // Activity feed
  const activities = [];

  function addActivity(type, text) {
    activities.unshift({
      type,
      text,
      time: new Date()
    });
    renderActivities();
  }

  function renderActivities() {
    const container = document.getElementById('activity-feed');
    if (!container) return;

    if (activities.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:2rem;color:var(--text-muted);font-size:0.85rem;">
          No recent activity. Start by asking a question or submitting an intake.
        </div>
      `;
      return;
    }

    container.innerHTML = activities.slice(0, 8).map(a => {
      const iconMap = { query: '🔍', intake: '📋', deadline: '⏰' };
      const elapsed = getElapsedTime(a.time);
      
      return `
        <div class="activity-item">
          <div class="activity-icon ${a.type}">${iconMap[a.type] || '📌'}</div>
          <div>
            <div class="activity-text">${a.text}</div>
            <div class="activity-time">${elapsed}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  function getElapsedTime(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  }

  // ═══════════════════════════════════════════
  // INITIALIZATION
  // ═══════════════════════════════════════════

  // Initial welcome message
  addChatMessage('assistant', `Welcome to **TaxHub Knowledge Brain** 🧠

I have access to a comprehensive knowledge base covering German tax law, including:

• **Einkommensteuergesetz (EStG)** — income types, deductions, tax rates
• **Umsatzsteuergesetz (UStG)** — VAT rates, Kleinunternehmerregelung, invoicing
• **Körperschaftsteuergesetz (KStG)** — GmbH/AG taxation
• **Abgabenordnung (AO)** — deadlines, penalties, procedures
• **Gewerbesteuer** — trade tax for businesses
• **Practical topics** — home office, commuting, company cars, travel expenses
• **E-invoicing** — XRechnung, ZUGFeRD requirements
• **Steuerberater practice** — fees (StBVV), onboarding, compliance

Ask me any question about German tax law and I'll provide a grounded, source-cited answer.`);

  renderSuggestions();
  updateIntakeStep(0);
  updateDashboardStats();
  updateDeadlines();
  renderActivities();

  // Add sample activities
  addActivity('query', 'Knowledge base loaded with <strong>45+ regulations</strong>');
  addActivity('deadline', 'Deadline tracker updated for <strong>2025/2026</strong>');
});
