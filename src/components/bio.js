import React from "react"
import { Link } from "gatsby"

function makeLink({ url, name, description }) {
  return (
    <li key={name}>
      <a href={url} target="_blank" rel="noopener noreferrer">{name}</a> - {description}
    </li>
  );
}

const projects = [{
  url: 'https://segment.com',
  name: 'Twilio Segment',
  description: 'Director of Engineering'
},{
  url: 'https://mixmax.com',
  name: 'Mixmax',
  description: 'Lead Engineer'
}, {
  url: 'https://salesforce.com',
  name: 'Salesforce',
  description: 'Lead Engineer'
}];

const favorites = [{
  url: 'https://themanagershandbook.com/',
  name: 'The Manager\'s Handbook',
  description: 'Guide to engineering management from Clearbit\'s CEO.'
}, {
  url: 'https://staffeng.com/book',
  name: 'Staff Engineer by Will Larson',
  description: 'Guide to understanding and being a great Staff+ engineer.'
}, {
  url: 'https://www.oreilly.com/library/view/the-managers-path/9781491973882/',
  name: 'The Manager\'s Path by Camille Fournier',
  description: 'Prescriptive guide to all roles from intern to VP Eng.'
}, {
  url: 'https://randsinrepose.com/archives/category/management/',
  name: 'Rands in Repose - Management',
  description: 'Entertaining and enlightening stories from the trenches. Also in book form: Managing Humans and The Art of Leadership - Small Things Done Well.'
}]

export function Intro() {
  return (
    <div className="intro">
      <h1 className="intro-name">Marcus Ericsson</h1>
      <p>
        Software engineer and people leader, currently Director of Engineering
        at Twilio Segment. I write about engineering leadership, building with
        AI agents, and personal finance.
      </p>
      <p>
        <Link to="/2022-12-30-about-me/">More about me</Link>
      </p>
    </div>
  )
}

export function WorkAndFavorites() {
  return (
    <div>
      <h2 className="page-heading">Work</h2>
      <ul>{projects.map(makeLink)}</ul>
      <h2 className="page-heading">Favorites</h2>
      <ul>{favorites.map(makeLink)}</ul>
    </div>
  )
}
