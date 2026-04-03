document.addEventListener('DOMContentLoaded', () => {
    const inputsContainer = document.getElementById('inputs-container');
    const addInputBtn = document.getElementById('add-input');
    const resetBtn = document.getElementById('reset-btn');
    const totalResult = document.getElementById('total-result');
    const errorMessage = document.getElementById('error-message');

    let inputCount = 2;

    // Add new input field
    const createInputField = () => {
        inputCount++;
        const div = document.createElement('div');
        div.className = 'input-group';
        div.innerHTML = `
            <label for="num-${inputCount}">Number ${inputCount}</label>
            <div style="position: relative; display: flex; align-items: center;">
                <input type="number" id="num-${inputCount}" class="calc-input" placeholder="0" step="any">
                <button class="remove-btn" title="Remove" tabindex="-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
            </div>
        `;
        
        // Add specific style for remove button (could also be in CSS)
        const removeStyle = `
            .remove-btn {
                position: absolute;
                right: 8px;
                background: rgba(239, 68, 68, 0.1);
                color: #ef4444;
                border: none;
                border-radius: 6px;
                padding: 4px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.2s;
            }
            .remove-btn:hover {
                background: rgba(239, 68, 68, 0.2);
                transform: scale(1.1);
            }
        `;
        
        // Append styles if not already present
        if (!document.getElementById('dynamic-styles')) {
            const style = document.createElement('style');
            style.id = 'dynamic-styles';
            style.innerHTML = removeStyle;
            document.head.appendChild(style);
        }

        inputsContainer.appendChild(div);
        
        // Re-calculate after adding (if any value exists)
        calculateSum();
        
        // Focus the new input
        div.querySelector('input').focus();
    };

    // Calculate sum logic
    const calculateSum = () => {
        const inputs = inputsContainer.querySelectorAll('input[type="number"]');
        let sum = 0;
        let hasError = false;

        inputs.forEach(input => {
            const value = parseFloat(input.value);
            if (!isNaN(value)) {
                sum += value;
            } else if (input.value !== '') {
                hasError = true;
            }
        });

        // Show/Hide error
        if (hasError) {
            errorMessage.classList.remove('hidden');
        } else {
            errorMessage.classList.add('hidden');
        }

        // Update result with animation
        const oldVal = parseFloat(totalResult.textContent);
        if (oldVal !== sum) {
            totalResult.textContent = Number.isInteger(sum) ? sum : sum.toFixed(2);
            triggerAnimation();
        }
    };

    // Animation trigger
    const triggerAnimation = () => {
        totalResult.classList.remove('bump');
        void totalResult.offsetWidth; // Trigger reflow
        totalResult.classList.add('bump');
        
        // Subtle color pulse for success
        totalResult.style.color = '#34d399';
        setTimeout(() => {
            totalResult.style.color = 'var(--accent-color)';
        }, 300);
    };

    // Event listeners
    addInputBtn.addEventListener('click', createInputField);

    resetBtn.addEventListener('click', () => {
        // Reset all inputs
        const inputs = inputsContainer.querySelectorAll('.input-group');
        inputs.forEach((group, index) => {
            const input = group.querySelector('input');
            if (index < 2) {
                input.value = '';
            } else {
                group.remove();
            }
        });
        
        inputCount = 2;
        totalResult.textContent = '0';
        errorMessage.classList.add('hidden');
        
        // Pulse animation on reset
        totalResult.style.transform = 'scale(0.9)';
        setTimeout(() => {
            totalResult.style.transform = 'scale(1)';
        }, 150);
    });

    // Delegate events for dynamic inputs
    inputsContainer.addEventListener('input', (e) => {
        if (e.target.classList.contains('calc-input')) {
            calculateSum();
        }
    });

    inputsContainer.addEventListener('click', (e) => {
        const removeBtn = e.target.closest('.remove-btn');
        if (removeBtn) {
            removeBtn.closest('.input-group').remove();
            calculateSum();
        }
    });

    // Handle keyboard shortcuts (Enter to add more)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.classList.contains('calc-input')) {
            createInputField();
        }
    });
});
