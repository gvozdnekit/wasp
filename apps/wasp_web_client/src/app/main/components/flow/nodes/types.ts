import { Node } from '@xyflow/react';
import { Position } from "@xyflow/system"

export type tNodeData = {

}

export type tMainNodeData = {
    forceToolbarVisible?: boolean
    toolbarPosition: Position
    label?: string
}

export type tMainNodeProps = Node<tMainNodeData>