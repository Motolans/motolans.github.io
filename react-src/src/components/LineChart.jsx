import { useEffect, useRef } from 'react'
import * as d3 from 'd3'

const datasets = [[10, 40, 15, 60, 30, 80, 55], [50,20,70,35,90,25,65]] 

// margin object to define the margins around the chart. This is a common practice in D3 to create space for axes and labels. The width and height of the chart are calculated by subtracting the left and right margins from the total width, and the top and bottom margins from the total height, respectively.
const margin = { top: 20, right: 30, bottom: 40, left: 40 }
const width = 400 - margin.left - margin.right
const height = 300 - margin.top - margin.bottom

export default function LineChart({ activeStep}) {
    const svgRef = useRef(null)
    const gRef = useRef(null) // holds group element
    const pathRef = useRef(null) // holds path element

    useEffect(() => {
        // Select the SVG element and append a group element to it. The group element is translated to account for the margins, so that the chart is drawn within the defined area.
        const svg = d3.select(svgRef.current)
        const g = svg.append('g')
            .attr('transform', `translate(${margin.left},${margin.top})`)

        gRef.current = g //store reference to group element for use between renders

        g.append('g')
            .attr('transform', `translate(0,${height})`)

    return (
        <svg ref={svgRef} width={width + margin.left + margin.right} height={height + margin.top + margin.bottom}></svg>
    )}, [])
    
}