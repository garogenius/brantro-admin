'use client'

import ComponentContainerCard from '@/components/ComponentContainerCard'
import { VectorMap } from 'react-jvectormap'

const mapContainerStyle = {
  width: '100%',
  height: '360px',
}

const WorldVectorMaps = () => {
  return (
    <ComponentContainerCard
      id="world_vector_map"
      title="World Vector Map"
    >
      <VectorMap
        map="world_mill"
        backgroundColor="transparent"
        zoomOnScroll
        markersSelectable
        markers={[
          { name: 'Canada', latLng: [56.1304, -106.3468] },
          { name: 'Brazil', latLng: [-14.235, -51.9253] },
          { name: 'Russia', latLng: [61, 105] },
          { name: 'China', latLng: [35.8617, 104.1954] },
          { name: 'United States', latLng: [37.0902, -95.7129] },
        ]}
        markerStyle={{
          initial: { fill: '#7f56da' },
          selected: { fill: '#22c55e' },
        }}
        regionStyle={{
          initial: {
            fill: 'rgba(169,183,197,0.3)',
          },
        }}
        style={mapContainerStyle}
      />
    </ComponentContainerCard>
  )
}

const CanadaMap = () => (
  <ComponentContainerCard id="canada_vector_map" title="Canada Vector Map">
    <VectorMap
      map="ca_mill"
      backgroundColor="transparent"
      zoomOnScroll={false}
      regionStyle={{
        initial: { fill: '#1e84c4' },
      }}
      style={mapContainerStyle}
    />
  </ComponentContainerCard>
)

const RussiaMap = () => (
  <ComponentContainerCard id="russia_vector_map" title="Russia Vector Map">
    <VectorMap
      map="ru_mill"
      backgroundColor="transparent"
      zoomOnScroll={false}
      regionStyle={{
        initial: { fill: '#1bb394' },
      }}
      style={mapContainerStyle}
    />
  </ComponentContainerCard>
)

const IraqMap = () => (
  <ComponentContainerCard id="iraq_vector_map" title="Iraq Vector Map">
    <VectorMap
      map="iq_mill"
      backgroundColor="transparent"
      zoomOnScroll={false}
      regionStyle={{
        initial: { fill: '#f8ac59' },
      }}
      style={mapContainerStyle}
    />
  </ComponentContainerCard>
)

const SpainMap = () => (
  <ComponentContainerCard id="spain_vector_map" title="Spain Vector Map">
    <VectorMap
      map="es_mill"
      backgroundColor="transparent"
      zoomOnScroll={false}
      regionStyle={{
        initial: { fill: '#23c6c8' },
      }}
      style={mapContainerStyle}
    />
  </ComponentContainerCard>
)

const AllVectorMaps = () => {
  return (
    <>
      <WorldVectorMaps />
      <CanadaMap />
      <RussiaMap />
      <IraqMap />
      <SpainMap />
    </>
  )
}

export default AllVectorMaps
