import { css } from 'lit';

export const style = css`
.card-margin-top {
  margin-top: 32px;
}
.attributes {
  display: flex;
  white-space: nowrap;
  padding: 8px;
}
.attributes.width-100 {
  padding: 2px;

}
.attribute ha-icon {
  margin-right: 10px;
  margin-left: 5px;
}
.attribute {
  white-space: nowrap;
  display: flex;  
  align-items: center;
  width: 50%;
}
#battery {
  float: right;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-right: 16px;
  margin-left: 8px;
}
/* Fork: badges come before the name and float right, so a long name wraps onto
   two lines beside them instead of running underneath. The header grows to fit. */
ha-card > .header > #battery {
  margin-top: 14px;
}
ha-card > .header-compact > #battery {
  margin-top: 6px;
}
.header {
  padding-top: 8px;
  height: 72px;
}
/* Fork: only the card's own top header grows to fit a two-line name. Bar rows also
   use the .header class, so these rules are limited to ha-card's direct child. */
ha-card > .header {
  min-height: 72px;
  height: auto;
}
ha-card > .header::after {
  content: "";
  display: block;
  clear: both;
}
ha-card > .header:not(.no-image) > #name,
ha-card > .header:not(.no-image) > #species {
  margin-left: 120px;
}
/* overflow: hidden would make the species line avoid the floated badges and drop
   below them; let it wrap beside them instead. */
ha-card > .header > #species {
  overflow: visible;
  white-space: normal;
}
.header-compact {
  padding-top: 4px;
  height: 55px;
}
.attribute .header, .attribute .header-compact {
  height: auto;
  padding-top: 0px;
}
.header > img {
  border-radius: 50%;
  width: 88px;
  height: 88px;
  object-fit: cover;
  margin-left: 16px;
  margin-right: 16px;
  margin-top: -32px;
  float: left;
  box-shadow: var( --ha-card-box-shadow, 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12), 0 3px 1px -2px rgba(0, 0, 0, 0.2) );
}
.header-compact > img {
  border-radius: 50%;
  width: 50px;
  height: 50px;
  object-fit: cover;
  margin-left: 8px;
  margin-right: 8px;
  margin-top: 0px;
  float: left;
  box-shadow: var( --ha-card-box-shadow, 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12), 0 3px 1px -2px rgba(0, 0, 0, 0.2) );
}
.header.no-image {
  height: auto;
  padding: 16px;
}
.header.no-image + .divider {
  margin-top: 0;
}
.header-compact.no-image {
  height: auto;
  padding: 8px 16px;
}
.header.no-image > #name,
.header-compact.no-image > #name {
  margin-top: 0;
  margin-left: 0;
}
.header > #name {
  font-weight: bold;
  width: 100%;
  margin-top: 16px;
  display: block;
}
ha-card > .header > #name {
  width: auto;
  line-height: 1.25;
  overflow-wrap: anywhere;
}
/* Fork: on phones the badges take most of the line, which split names mid-word
   when a word was too long to fit. Give the name and species the space beside the picture
   and put the badges on their own line underneath. */
@media (max-width: 600px) {
  ha-card > .header:not(.no-image) {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-rows: auto 1fr auto;
  }
  ha-card > .header:not(.no-image)::after {
    content: none;
  }
  ha-card > .header:not(.no-image) > img {
    grid-column: 1;
    grid-row: 1 / 3;
  }
  ha-card > .header:not(.no-image) > #name,
  ha-card > .header:not(.no-image) > #species {
    grid-column: 2;
    margin-left: 0;
    margin-right: 8px;
  }
  ha-card > .header:not(.no-image) > #name {
    grid-row: 1;
    overflow-wrap: break-word;
  }
  ha-card > .header:not(.no-image) > #species {
    grid-row: 2;
  }
  ha-card > .header:not(.no-image) > #battery {
    grid-column: 1 / 3;
    grid-row: 3;
    justify-self: end;
    margin-top: 4px;
    margin-bottom: 4px;
  }
}
.header-compact > #name {
  font-weight: bold;
  width: 100%;
  margin-top: 8px;
  display: block;
  white-space: nowrap;
}
#name ha-icon {
    color: var(--error-color, #db4437);
}
.header > #species {
  color: var(--secondary-text-color);
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.header-compact > #species {
  line-height: 85%;
  color: var(--secondary-text-color);
  font-size: 0.8em;
  margin-top: 0px;
  margin-right: 4px;
  opacity: 0.4;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.meter {
  height: 8px;
  background-color: var(--primary-background-color);
  border-radius: 2px;
  display: inline-grid;
  overflow: hidden;
}
.meter.red {
  flex-grow: 1;
  margin-right: 5px;
  max-width: 5%
}
.meter-wrap {
  flex-grow: 10;
  margin-right: 5px;
  max-width: 40%;
  position: relative;
  display: inline-grid;
}
.attribute.tooltip.width-100 .meter-wrap {
  max-width: 90%;
}
.attribute.tooltip.width-100.has-units .meter-wrap {
  max-width: 70%;
}
.attribute.has-limits {
  padding-bottom: 12px;
}
.meter-wrap > .limits {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  /* A short bar is narrower than its two labels; keep them apart. */
  gap: 0.6em;
  white-space: nowrap;
  font-size: 0.7em;
  line-height: 1.4;
  color: var(--secondary-text-color);
}
.meter > span {
  grid-row: 1;
  grid-column: 1;
  height: 100%;
}
.meter > .good {
  background-color: var(--success-color, #43a047);
}
.meter > .bad {
  background-color: var(--error-color, #db4437);
}
.meter > .unavailable {
  background-color: rgba(158,158,158,1);
}
.divider {
  height: 1px;
  background-color: #727272;
  opacity: 0.25;
  margin-left: 8px;
  margin-right: 8px;
}
.tooltip {
  position: relative;
}
.tooltip .tip {
  display: none;
  opacity: 0;
  visibility: hidden;
  position: absolute;
  padding: 6px 10px;
  top: 3.3em;
  left: 50%;
  -webkit-transform: translateX(-50%) translateY(-180%);
          transform: translateX(-50%) translateY(-180%);
  background: grey;
  color: white;
  white-space: nowrap;
  z-index: 2;
  border-radius: 2px;
  transition: opacity 0.2s cubic-bezier(0.64, 0.09, 0.08, 1), -webkit-transform 0.2s cubic-bezier(0.64, 0.09, 0.08, 1);
  transition: opacity 0.2s cubic-bezier(0.64, 0.09, 0.08, 1), transform 0.2s cubic-bezier(0.64, 0.09, 0.08, 1);
  transition: opacity 0.2s cubic-bezier(0.64, 0.09, 0.08, 1), transform 0.2s cubic-bezier(0.64, 0.09, 0.08, 1), -webkit-transform 0.2s cubic-bezier(0.64, 0.09, 0.08, 1);
}
.battery.tooltip .tip {
  top: 2em;
}
.extra-badge {
  display: inline-block;
  margin-right: 8px;
  cursor: pointer;
}
.extra-badge .badge-text {
  font-size: 0.9em;
  margin-left: 2px;
  vertical-align: middle;
}
.extra-badge.tooltip .tip {
  top: 2em;
}
.extra-badge.two-line {
  white-space: nowrap;
}
.extra-badge.two-line .badge-text {
  display: inline-flex;
  flex-direction: column;
  line-height: 1.15;
}
.extra-badge .badge-next {
  font-size: 0.8em;
  opacity: 0.7;
}
.extra-badge .badge-next.today {
  color: #FFA726;
  opacity: 1;
}
.extra-badge .badge-next.late {
  color: #EF5350;
  opacity: 1;
}
.extra-badge .badge-due.today {
  color: #FFA726;
}
.extra-badge .badge-due.late {
  color: #EF5350;
}
.extra-badge .badge-last {
  font-size: 0.8em;
  opacity: 0.7;
}
.tooltip:hover .tip, .tooltip:active .tip {
  display: block;
  opacity: 1;
  visibility: visible;
  -webkit-transform: translateX(-50%) translateY(-200%);
          transform: translateX(-50%) translateY(-200%);
}
.width-100 {
  width: 100%;
  margin-bottom: 3px;
  margin-right: 5px;
}
@media (max-width: 600px) {
  .header > .unit {
    display: none;
  }
}
.care-info {
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.care-item {
  display: flex;
  flex-direction: column;
}
.care-heading {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 500;
  margin-bottom: 2px;
}
.care-heading ha-icon {
  color: var(--secondary-text-color);
}
.care-text {
  white-space: normal;
  overflow-wrap: break-word;
  line-height: 1.4;
  color: var(--secondary-text-color);
}
.care-info--dialog {
  padding: 4px 4px 8px;
}
.care-info-empty {
  padding: 8px 4px;
  color: var(--secondary-text-color);
}
.has-lightbox {
  cursor: pointer;
}
.image-dialog {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.image-dialog img {
  max-width: 100%;
  max-height: 80vh;
  object-fit: contain;
}
`;
