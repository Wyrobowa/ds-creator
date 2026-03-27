import clsx from 'clsx';
import { useId, useState, useRef, useEffect, type KeyboardEvent } from 'react';

import styles from './Dropdown.module.css';
import type { DropdownProps, DropdownOption } from './Dropdown.types.ts';

export const Dropdown = ({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = 'Select an option',
  label,
  helperText,
  error,
  disabled,
  size = 'md',
  className,
  id,
  fullWidth = false,
}: DropdownProps) => {
  const baseId = useId();
  const componentId = id ?? `ds-dropdown-${baseId}`;
  const helperId = helperText ? `${componentId}-help` : undefined;

  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const currentValue = value !== undefined ? value : internalValue;
  const selectedOption = options.find((opt) => opt.value === currentValue);
  const activeOptionId = focusedIndex >= 0 ? `${componentId}-opt-${focusedIndex}` : undefined;

  const toggleDropdown = () => {
    if (!disabled) {
      const nextIsOpen = !isOpen;
      setIsOpen(nextIsOpen);

      if (nextIsOpen) {
        if (focusedIndex === -1) {
          const selectedIdx = options.findIndex((opt) => opt.value === currentValue);
          setFocusedIndex(selectedIdx >= 0 ? selectedIdx : 0);
        }
      } else {
        setFocusedIndex(-1);
      }
    }
  };

  const handleOptionClick = (option: DropdownOption, index: number) => {
    if (option.disabled) {
      return;
    }

    if (value === undefined) {
      setInternalValue(option.value);
    }

    onChange?.(option.value);
    setIsOpen(false);
    setFocusedIndex(index);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) {
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(options.findIndex((opt) => opt.value === currentValue) || 0);
        } else {
          setFocusedIndex((prev) => (prev < options.length - 1 ? prev + 1 : prev));
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(
            options.findIndex((opt) => opt.value === currentValue) || options.length - 1
          );
        } else {
          setFocusedIndex((prev) => (prev > 0 ? prev - 1 : prev));
        }
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(options.findIndex((opt) => opt.value === currentValue) || 0);
        } else if (focusedIndex >= 0) {
          handleOptionClick(options[focusedIndex], focusedIndex);
        }
        break;
      case 'Escape':
        if (isOpen) {
          event.preventDefault();
          setIsOpen(false);
          setFocusedIndex(-1);
          triggerRef.current?.focus();
        }
        break;
      case 'Tab':
        if (isOpen) {
          setIsOpen(false);
          setFocusedIndex(-1);
        }
        break;
      case 'Home':
        if (isOpen) {
          event.preventDefault();
          setFocusedIndex(0);
        }
        break;
      case 'End':
        if (isOpen) {
          event.preventDefault();
          setFocusedIndex(options.length - 1);
        }
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    if (isOpen && focusedIndex >= 0) {
      const element = document.getElementById(`${componentId}-opt-${focusedIndex}`);
      element?.scrollIntoView({ block: 'nearest' });
    }
  }, [focusedIndex, isOpen, componentId]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setFocusedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div
      className={clsx(
        styles.wrapper,
        styles[size],
        fullWidth && styles.fullWidth,
        error && styles.error,
        className
      )}
      ref={containerRef}
    >
      {label && (
        <label htmlFor={componentId} className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.container}>
        <button
          id={componentId}
          ref={triggerRef}
          type="button"
          className={clsx(styles.trigger, isOpen && styles.isOpen)}
          onClick={toggleDropdown}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-describedby={helperId}
          aria-invalid={error || undefined}
          aria-controls={isOpen ? `${componentId}-menu` : undefined}
          aria-activedescendant={isOpen ? activeOptionId : undefined}
        >
          <span className={styles.selectedLabel}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <span className={styles.icon} aria-hidden="true">
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.5 4.5L6 8L9.5 4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>

        {isOpen && (
          <ul
            id={`${componentId}-menu`}
            className={styles.menu}
            role="listbox"
            aria-labelledby={label ? undefined : componentId}
          >
            {options.map((option, index) => {
              const isSelected = option.value === currentValue;
              const isFocused = index === focusedIndex;
              return (
                <li
                  key={option.value}
                  id={`${componentId}-opt-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  className={clsx(
                    styles.option,
                    isSelected && styles.optionSelected,
                    isFocused && styles.optionFocused,
                    option.disabled && styles.optionDisabled
                  )}
                  onClick={() => handleOptionClick(option, index)}
                  onMouseEnter={() => !option.disabled && setFocusedIndex(index)}
                >
                  <span className={styles.optionLabel}>{option.label}</span>
                  {option.description && (
                    <span className={styles.optionDescription}>{option.description}</span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {helperText && (
        <span id={helperId} className={clsx(styles.helperText, error && styles.errorText)}>
          {helperText}
        </span>
      )}
    </div>
  );
};
