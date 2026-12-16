import * as React from 'react';
import { type HapticName } from '@nirmal/design-system-core';
import { type IconLike } from './icon.js';
interface FieldShell {
    label: React.ReactNode;
    help?: React.ReactNode;
    error?: React.ReactNode;
    optional?: React.ReactNode;
    id?: string;
    className?: string;
    style?: React.CSSProperties;
}
export interface TextFieldProps extends FieldShell, Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'defaultValue' | 'className' | 'style'> {
    value?: string;
    defaultValue?: string;
    onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement>) => void;
    /** Leading icon inside the box. */
    icon?: IconLike;
    /** Trailing unit, for example "m". */
    affix?: React.ReactNode;
}
/** Single-line text entry with a visible label, help text and an error message. */
export declare const TextField: React.ForwardRefExoticComponent<TextFieldProps & React.RefAttributes<HTMLInputElement>>;
export interface TextAreaProps extends FieldShell, Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange' | 'value' | 'defaultValue' | 'className' | 'style'> {
    value?: string;
    defaultValue?: string;
    onChange?: (value: string, event: React.ChangeEvent<HTMLTextAreaElement>) => void;
    /** Show "n / maxLength" under the box. Needs maxLength. */
    showCount?: boolean;
}
/** Multi-line text with an optional character count. */
export declare const TextArea: React.ForwardRefExoticComponent<TextAreaProps & React.RefAttributes<HTMLTextAreaElement>>;
export type SelectOption = string | {
    value: string;
    label: string;
    disabled?: boolean;
};
export interface SelectProps extends FieldShell, Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange' | 'className' | 'style'> {
    options: SelectOption[];
    onChange?: (value: string, event: React.ChangeEvent<HTMLSelectElement>) => void;
    icon?: IconLike;
}
/** One choice from five to fifteen, on the native select. */
export declare const Select: React.ForwardRefExoticComponent<SelectProps & React.RefAttributes<HTMLSelectElement>>;
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'type'> {
    label: React.ReactNode;
    /** The mixed state, for "select all". */
    indeterminate?: boolean;
    onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
}
/** An option that is on or off inside a form. The whole row is the hit area. */
export declare const Checkbox: React.ForwardRefExoticComponent<CheckboxProps & React.RefAttributes<HTMLInputElement>>;
export interface FieldsetProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
    legend: React.ReactNode;
}
/** Groups checkboxes or radios under a legend. */
export declare function Fieldset({ legend, className, children, ...rest }: FieldsetProps): React.JSX.Element;
export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label: React.ReactNode;
}
export declare const Radio: React.ForwardRefExoticComponent<RadioProps & React.RefAttributes<HTMLInputElement>>;
export interface RadioGroupProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, 'onChange' | 'defaultValue'> {
    legend: React.ReactNode;
    options: SelectOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    name?: string;
}
/** Exactly one of two to five visible options. */
export declare function RadioGroup({ legend, options, value, defaultValue, onChange, name, ...rest }: RadioGroupProps): React.JSX.Element;
export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'type'> {
    label: React.ReactNode;
    description?: React.ReactNode;
    /** Keep the label for screen readers only, for rows that show it elsewhere. */
    hideLabel?: boolean;
    onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
    haptic?: HapticName | false;
}
/** A setting that changes at once. The label says what is on. */
export declare const Switch: React.ForwardRefExoticComponent<SwitchProps & React.RefAttributes<HTMLInputElement>>;
export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'defaultValue' | 'type'> {
    label: React.ReactNode;
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    /** Appended to the shown value, for example " m" or "%". */
    unit?: string;
    onChange?: (value: number) => void;
}
/** A value from a range, always shown next to its label. Steps tick on touch devices. */
export declare function Slider({ label, value, defaultValue, min, max, step, unit, onChange, id, className, style, ...rest }: SliderProps): React.JSX.Element;
export interface SegmentOption {
    value: string;
    label: React.ReactNode;
    icon?: IconLike;
}
export interface SegmentedControlProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
    /** Names the group for screen readers. */
    label: string;
    options: Array<SegmentOption | string>;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    size?: 'sm' | 'md';
    name?: string;
}
/** Two to five views of the same content. Native radios, so arrow keys and forms just work. */
export declare function SegmentedControl({ label, options, value, defaultValue, onChange, size, name, className, ...rest }: SegmentedControlProps): React.JSX.Element;
export interface SearchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'defaultValue' | 'type'> {
    /** Visually hidden label. */
    label: string;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    onClear?: () => void;
    /** Focus the field when "/" is pressed outside other fields, and show the hint. */
    shortcut?: boolean;
}
/** A search field with a clear button and an optional "/" shortcut. */
export declare function Search({ label, value, defaultValue, onChange, onClear, shortcut, id, className, style, placeholder, ...rest }: SearchProps): React.JSX.Element;
export interface CalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
    /** ISO date, for example "2026-12-15". */
    value?: string;
    defaultValue?: string;
    onChange?: (iso: string) => void;
    /** 0 for Sunday (Nepal and Japan), 1 for Monday. */
    weekStart?: number;
    label?: string;
}
/** A month grid. Arrow keys move by day and week; the month follows. */
export declare function Calendar({ value, defaultValue, onChange, weekStart, label, className, ...rest }: CalendarProps): React.JSX.Element;
export interface DatePickerProps extends Omit<FieldShell, 'error'> {
    value?: string;
    defaultValue?: string;
    onChange?: (iso: string) => void;
    weekStart?: number;
    calendarLabel?: string;
    /** Shown when a typed date cannot be read. */
    invalidMessage?: string;
}
/** A typed date field with a calendar beside it. Typing is always allowed. */
export declare function DatePicker({ label, help, optional, id, className, style, value, defaultValue, onChange, weekStart, calendarLabel, invalidMessage }: DatePickerProps): React.JSX.Element;
export interface FileUploadProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'type' | 'title'> {
    title?: React.ReactNode;
    hint?: React.ReactNode;
    onFiles?: (files: File[]) => void;
    /** Illicon drawn above the title. */
    illicon?: string;
}
/** A drop zone with a real file input inside: click, keyboard and drag all work. */
export declare function FileUpload({ title, hint, onFiles, illicon, className, style, multiple, ...rest }: FileUploadProps): React.JSX.Element;
export interface FileItem {
    name: string;
    icon?: string;
    size?: string;
    progress?: number;
    error?: string;
    done?: boolean;
    onRetry?: () => void;
}
export interface FileListProps extends React.HTMLAttributes<HTMLUListElement> {
    files: FileItem[];
}
/** Per-file progress, success and failure under a FileUpload. */
export declare function FileList({ files, className, ...rest }: FileListProps): React.JSX.Element;
export {};
