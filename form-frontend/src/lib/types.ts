export type Lookup =
    | { kind: 'dataset'; name: string }
    | { kind: 'query'; valuePath?: string | null; idPath?: string | null };

export type Field = {
    name: string;
    label?: string;
    type: 'string' | 'textarea' | 'select' | 'checkbox' | 'date';
    required?: boolean;
    visibleIf?: string | null;
    readOnlyIf?: string | null;
    options?: Array<{ value: any; label: string }>; // optional statisch
    lookup?: Lookup; // dynamisch (dataset/query)
};

export type Step = {
    key: string;
    title: string;
    fields: Field[];
};

export type FormSchema = {
    version?: number;
    steps: Step[];
};
