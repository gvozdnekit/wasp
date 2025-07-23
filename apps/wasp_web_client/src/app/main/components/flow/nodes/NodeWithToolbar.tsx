import React, { memo } from 'react';
import {
    NodeToolbar,
    NodeProps
} from '@xyflow/react';
import styles from "./styles.module.scss"

import { tMainNodeProps } from "./types"

type tToolbarRowProps = {
    id: string
    label: string
    value: string
}
const ToolbarRow: React.FC<tToolbarRowProps> = ({ id, label, value }) => {
    const [inputValue, setInputValue] = React.useState(value || "")

    const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault()
        const { value } = e.target
        setInputValue(value)
    }
    return (
        <div className={styles.row}>
            <label htmlFor={id}>{label}</label>
            <input id={id} value={inputValue} onChange={onInputChange} />
        </div>
    )
}

export const NodeWithToolbar: React.FC<NodeProps<tMainNodeProps>> = ({ data }) => {
    return (
        <>
            <NodeToolbar
                isVisible={data.forceToolbarVisible || undefined}
                position={data.toolbarPosition}
                className={styles.tool_bar}
            >
                <ToolbarRow id='1' label='Name' value='Vasya' />
                <ToolbarRow id='2' label='LastName' value='Green' />
                <ToolbarRow id='3' label='Date' value='12.12.1999' />
            </NodeToolbar>
            <div className={styles.node}>Vasya Green</div>
        </>
    );
}
