"use client";

import ComponentContainerCard from "@/components/ComponentContainerCard";
import UIExamplesList from "@/components/UIExamplesList";
import {
  GoogleMap,
  Marker,
  InfoWindow,
  Polyline,
  useJsApiLoader,
} from "@react-google-maps/api";
import { useState, useRef } from "react";
import { Col, Row } from "react-bootstrap";

const containerStyle = {
  width: "100%",
  height: "400px",
};

const BasicMap = () => {
  return (
    <ComponentContainerCard id="basic_google_map" title="Basic Example">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={{ lat: 21.569874, lng: 71.5893798 }}
        zoom={14}
        options={{
          zoomControlOptions: {
            position: window.google?.maps.ControlPosition.LEFT_TOP,
          },
        }}
      />
    </ComponentContainerCard>
  );
};

const MapWithMarkers = () => {
  const [selected, setSelected] = useState<any>(null);

  return (
    <ComponentContainerCard id="google_map" title="Markers Google Map">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={{ lat: 21.569874, lng: 71.5893798 }}
        zoom={18}
      >
        <Marker
          position={{ lat: 21.569874, lng: 71.5893798 }}
          onClick={() => alert("You clicked this marker")}
        />

        <Marker
          position={{ lat: 21.56969, lng: 71.5893798 }}
          onClick={() => setSelected({ name: "Marker with InfoWindow" })}
        />

        {selected && (
          <InfoWindow
            position={{ lat: 21.56969, lng: 71.5893798 }}
            onCloseClick={() => setSelected(null)}
          >
            <div>{selected.name}</div>
          </InfoWindow>
        )}
      </GoogleMap>
    </ComponentContainerCard>
  );
};

const StreetViewMap = () => {
  const mapRef = useRef<google.maps.Map | null>(null);

  const onLoad = (map: google.maps.Map) => {
    mapRef.current = map;
    const streetView = map.getStreetView();
    streetView.setPosition({ lat: 40.7295174, lng: -73.9986496 });
    streetView.setPov({ heading: 34, pitch: 10 });
    streetView.setVisible(true);
  };

  return (
    <ComponentContainerCard id="street_view" title="Street View">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={{ lat: 40.7295174, lng: -73.9986496 }}
        zoom={14}
        onLoad={onLoad}
        options={{ streetViewControl: true }}
      />
    </ComponentContainerCard>
  );
};

const PolyLineMap = () => {
  const polyline = [
    { lat: 37.789411, lng: -122.422116 },
    { lat: 37.785757, lng: -122.421333 },
    { lat: 37.789352, lng: -122.415346 },
  ];

  return (
    <ComponentContainerCard id="poly_line" title="PolyLine Google Map">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={polyline[0]}
        zoom={14}
      >
        <Polyline
          path={polyline}
          options={{
            strokeColor: "#0000FF",
            strokeOpacity: 0.8,
            strokeWeight: 2,
          }}
        />
      </GoogleMap>
    </ComponentContainerCard>
  );
};

const StyledMap = ({ id, title, styles }: any) => (
  <ComponentContainerCard id={id} title={title}>
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={{ lat: -12.043333, lng: -77.028333 }}
      zoom={14}
      options={{ styles }}
    />
  </ComponentContainerCard>
);

const AllGoogleMaps = () => {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!,
  });

  if (!isLoaded) return <div>Loading Maps...</div>;

  return (
    <Row>
      <Col xl={9}>
        <BasicMap />
        <MapWithMarkers />
        <StreetViewMap />
        <PolyLineMap />
      </Col>

      <Col xl={3}>
        <UIExamplesList
          examples={[
            { link: "#basic_google_map", label: "Basic" },
            { link: "#google_map", label: "Markers" },
            { link: "#street_view", label: "Street View" },
            { link: "#poly_line", label: "PolyLine" },
          ]}
        />
      </Col>
    </Row>
  );
};

export default AllGoogleMaps;
