[**SDS - API Reference**](../../../README.md)

***

[SDS - API Reference](../../../README.md) / [ui/primitives](../README.md) / RadioGroupProps

# Interface: RadioGroupProps

Defined in: [src/ui/primitives/Radio/Radio.tsx:11](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Radio/Radio.tsx#L11)

Used by TextField, SelectField, TextareaField, SliderField, etc.

## Extends

- `Omit`\<`RACRadioGroupProps`, `"children"`\>.[`SharedFieldProps`](../type-aliases/SharedFieldProps.md)

## Properties

### orientation?

> `optional` **orientation**: `Orientation`

Defined in: node\_modules/@react-types/radio/src/index.d.ts:38

The axis the Radio Button(s) should align with.

#### Default

```ts
'vertical'
```

#### Inherited from

`Omit.orientation`

***

### aria-label?

> `optional` **aria-label**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:37

Defines a string value that labels the current element.

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`aria-label`](DialogButtonProps.md#aria-label)

***

### aria-labelledby?

> `optional` **aria-labelledby**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:42

Identifies the element (or elements) that labels the current element.

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`aria-labelledby`](DialogButtonProps.md#aria-labelledby)

***

### aria-describedby?

> `optional` **aria-describedby**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:47

Identifies the element (or elements) that describes the object.

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`aria-describedby`](DialogButtonProps.md#aria-describedby)

***

### aria-details?

> `optional` **aria-details**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:52

Identifies the element (or elements) that provide a detailed, extended description for the object.

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`aria-details`](DialogButtonProps.md#aria-details)

***

### aria-errormessage?

> `optional` **aria-errormessage**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:60

Identifies the element that provides an error message for the object.

#### Inherited from

`Omit.aria-errormessage`

***

### id?

> `optional` **id**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:69

The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`id`](DialogButtonProps.md#id)

***

### name?

> `optional` **name**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:137

The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname).

#### Inherited from

`Omit.name`

***

### form?

> `optional` **form**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:143

The `<form>` element to associate the input with.
The value of this attribute must be the id of a `<form>` in the same document.
See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form).

#### Inherited from

`Omit.form`

***

### dir?

> `optional` **dir**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:247

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`dir`](DialogButtonProps.md#dir)

***

### lang?

> `optional` **lang**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:248

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`lang`](DialogButtonProps.md#lang)

***

### hidden?

> `optional` **hidden**: `boolean`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:249

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`hidden`](DialogButtonProps.md#hidden)

***

### inert?

> `optional` **inert**: `boolean`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:250

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`inert`](DialogButtonProps.md#inert)

***

### translate?

> `optional` **translate**: `"yes"` \| `"no"`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:251

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`translate`](DialogButtonProps.md#translate)

***

### onClick?

> `optional` **onClick**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:267

#### Inherited from

`Omit.onClick`

***

### onClickCapture?

> `optional` **onClickCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:268

#### Inherited from

`Omit.onClickCapture`

***

### onAuxClick?

> `optional` **onAuxClick**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:269

#### Inherited from

`Omit.onAuxClick`

***

### onAuxClickCapture?

> `optional` **onAuxClickCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:270

#### Inherited from

`Omit.onAuxClickCapture`

***

### onContextMenu?

> `optional` **onContextMenu**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:271

#### Inherited from

`Omit.onContextMenu`

***

### onContextMenuCapture?

> `optional` **onContextMenuCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:272

#### Inherited from

`Omit.onContextMenuCapture`

***

### onDoubleClick?

> `optional` **onDoubleClick**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:273

#### Inherited from

`Omit.onDoubleClick`

***

### onDoubleClickCapture?

> `optional` **onDoubleClickCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:274

#### Inherited from

`Omit.onDoubleClickCapture`

***

### onMouseDown?

> `optional` **onMouseDown**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:275

#### Inherited from

`Omit.onMouseDown`

***

### onMouseDownCapture?

> `optional` **onMouseDownCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:276

#### Inherited from

`Omit.onMouseDownCapture`

***

### onMouseEnter?

> `optional` **onMouseEnter**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:277

#### Inherited from

`Omit.onMouseEnter`

***

### onMouseLeave?

> `optional` **onMouseLeave**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:278

#### Inherited from

`Omit.onMouseLeave`

***

### onMouseMove?

> `optional` **onMouseMove**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:279

#### Inherited from

`Omit.onMouseMove`

***

### onMouseMoveCapture?

> `optional` **onMouseMoveCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:280

#### Inherited from

`Omit.onMouseMoveCapture`

***

### onMouseOut?

> `optional` **onMouseOut**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:281

#### Inherited from

`Omit.onMouseOut`

***

### onMouseOutCapture?

> `optional` **onMouseOutCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:282

#### Inherited from

`Omit.onMouseOutCapture`

***

### onMouseOver?

> `optional` **onMouseOver**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:283

#### Inherited from

`Omit.onMouseOver`

***

### onMouseOverCapture?

> `optional` **onMouseOverCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:284

#### Inherited from

`Omit.onMouseOverCapture`

***

### onMouseUp?

> `optional` **onMouseUp**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:285

#### Inherited from

`Omit.onMouseUp`

***

### onMouseUpCapture?

> `optional` **onMouseUpCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:286

#### Inherited from

`Omit.onMouseUpCapture`

***

### onTouchCancel?

> `optional` **onTouchCancel**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:289

#### Inherited from

`Omit.onTouchCancel`

***

### onTouchCancelCapture?

> `optional` **onTouchCancelCapture**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:290

#### Inherited from

`Omit.onTouchCancelCapture`

***

### onTouchEnd?

> `optional` **onTouchEnd**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:291

#### Inherited from

`Omit.onTouchEnd`

***

### onTouchEndCapture?

> `optional` **onTouchEndCapture**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:292

#### Inherited from

`Omit.onTouchEndCapture`

***

### onTouchMove?

> `optional` **onTouchMove**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:293

#### Inherited from

`Omit.onTouchMove`

***

### onTouchMoveCapture?

> `optional` **onTouchMoveCapture**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:294

#### Inherited from

`Omit.onTouchMoveCapture`

***

### onTouchStart?

> `optional` **onTouchStart**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:295

#### Inherited from

`Omit.onTouchStart`

***

### onTouchStartCapture?

> `optional` **onTouchStartCapture**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:296

#### Inherited from

`Omit.onTouchStartCapture`

***

### onPointerDown?

> `optional` **onPointerDown**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:299

#### Inherited from

`Omit.onPointerDown`

***

### onPointerDownCapture?

> `optional` **onPointerDownCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:300

#### Inherited from

`Omit.onPointerDownCapture`

***

### onPointerMove?

> `optional` **onPointerMove**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:301

#### Inherited from

`Omit.onPointerMove`

***

### onPointerMoveCapture?

> `optional` **onPointerMoveCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:302

#### Inherited from

`Omit.onPointerMoveCapture`

***

### onPointerUp?

> `optional` **onPointerUp**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:303

#### Inherited from

`Omit.onPointerUp`

***

### onPointerUpCapture?

> `optional` **onPointerUpCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:304

#### Inherited from

`Omit.onPointerUpCapture`

***

### onPointerCancel?

> `optional` **onPointerCancel**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:305

#### Inherited from

`Omit.onPointerCancel`

***

### onPointerCancelCapture?

> `optional` **onPointerCancelCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:306

#### Inherited from

`Omit.onPointerCancelCapture`

***

### onPointerEnter?

> `optional` **onPointerEnter**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:307

#### Inherited from

`Omit.onPointerEnter`

***

### onPointerLeave?

> `optional` **onPointerLeave**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:308

#### Inherited from

`Omit.onPointerLeave`

***

### onPointerOver?

> `optional` **onPointerOver**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:309

#### Inherited from

`Omit.onPointerOver`

***

### onPointerOverCapture?

> `optional` **onPointerOverCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:310

#### Inherited from

`Omit.onPointerOverCapture`

***

### onPointerOut?

> `optional` **onPointerOut**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:311

#### Inherited from

`Omit.onPointerOut`

***

### onPointerOutCapture?

> `optional` **onPointerOutCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:312

#### Inherited from

`Omit.onPointerOutCapture`

***

### onGotPointerCapture?

> `optional` **onGotPointerCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:313

#### Inherited from

`Omit.onGotPointerCapture`

***

### onGotPointerCaptureCapture?

> `optional` **onGotPointerCaptureCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:314

#### Inherited from

`Omit.onGotPointerCaptureCapture`

***

### onLostPointerCapture?

> `optional` **onLostPointerCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:315

#### Inherited from

`Omit.onLostPointerCapture`

***

### onLostPointerCaptureCapture?

> `optional` **onLostPointerCaptureCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:316

#### Inherited from

`Omit.onLostPointerCaptureCapture`

***

### onScroll?

> `optional` **onScroll**: `UIEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:319

#### Inherited from

`Omit.onScroll`

***

### onScrollCapture?

> `optional` **onScrollCapture**: `UIEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:320

#### Inherited from

`Omit.onScrollCapture`

***

### onWheel?

> `optional` **onWheel**: `WheelEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:323

#### Inherited from

`Omit.onWheel`

***

### onWheelCapture?

> `optional` **onWheelCapture**: `WheelEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:324

#### Inherited from

`Omit.onWheelCapture`

***

### onAnimationStart?

> `optional` **onAnimationStart**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:327

#### Inherited from

`Omit.onAnimationStart`

***

### onAnimationStartCapture?

> `optional` **onAnimationStartCapture**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:328

#### Inherited from

`Omit.onAnimationStartCapture`

***

### onAnimationEnd?

> `optional` **onAnimationEnd**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:329

#### Inherited from

`Omit.onAnimationEnd`

***

### onAnimationEndCapture?

> `optional` **onAnimationEndCapture**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:330

#### Inherited from

`Omit.onAnimationEndCapture`

***

### onAnimationIteration?

> `optional` **onAnimationIteration**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:331

#### Inherited from

`Omit.onAnimationIteration`

***

### onAnimationIterationCapture?

> `optional` **onAnimationIterationCapture**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:332

#### Inherited from

`Omit.onAnimationIterationCapture`

***

### onTransitionCancel?

> `optional` **onTransitionCancel**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:335

#### Inherited from

`Omit.onTransitionCancel`

***

### onTransitionCancelCapture?

> `optional` **onTransitionCancelCapture**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:336

#### Inherited from

`Omit.onTransitionCancelCapture`

***

### onTransitionEnd?

> `optional` **onTransitionEnd**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:337

#### Inherited from

`Omit.onTransitionEnd`

***

### onTransitionEndCapture?

> `optional` **onTransitionEndCapture**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:338

#### Inherited from

`Omit.onTransitionEndCapture`

***

### onTransitionRun?

> `optional` **onTransitionRun**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:339

#### Inherited from

`Omit.onTransitionRun`

***

### onTransitionRunCapture?

> `optional` **onTransitionRunCapture**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:340

#### Inherited from

`Omit.onTransitionRunCapture`

***

### onTransitionStart?

> `optional` **onTransitionStart**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:341

#### Inherited from

`Omit.onTransitionStart`

***

### onTransitionStartCapture?

> `optional` **onTransitionStartCapture**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:342

#### Inherited from

`Omit.onTransitionStartCapture`

***

### onFocus()?

> `optional` **onFocus**: (`e`) => `void`

Defined in: node\_modules/@react-types/shared/src/events.d.ts:85

Handler that is called when the element receives focus.

#### Parameters

##### e

`FocusEvent`\<`Element`\>

#### Returns

`void`

#### Inherited from

`Omit.onFocus`

***

### onBlur()?

> `optional` **onBlur**: (`e`) => `void`

Defined in: node\_modules/@react-types/shared/src/events.d.ts:87

Handler that is called when the element loses focus.

#### Parameters

##### e

`FocusEvent`\<`Element`\>

#### Returns

`void`

#### Inherited from

`Omit.onBlur`

***

### onFocusChange()?

> `optional` **onFocusChange**: (`isFocused`) => `void`

Defined in: node\_modules/@react-types/shared/src/events.d.ts:89

Handler that is called when the element's focus status changes.

#### Parameters

##### isFocused

`boolean`

#### Returns

`void`

#### Inherited from

`Omit.onFocusChange`

***

### isRequired?

> `optional` **isRequired**: `boolean`

Defined in: node\_modules/@react-types/shared/src/inputs.d.ts:23

Whether user input is required on the input before form submission.

#### Inherited from

`Omit.isRequired`

***

### isInvalid?

> `optional` **isInvalid**: `boolean`

Defined in: node\_modules/@react-types/shared/src/inputs.d.ts:25

Whether the input value is invalid.

#### Inherited from

`Omit.isInvalid`

***

### validate()?

> `optional` **validate**: (`value`) => `true` \| `ValidationError` \| `null` \| `undefined`

Defined in: node\_modules/@react-types/shared/src/inputs.d.ts:41

A function that returns an error message if a given value is invalid.
Validation errors are displayed to the user when the form is submitted
if `validationBehavior="native"`. For realtime validation, use the `isInvalid`
prop instead.

#### Parameters

##### value

`string` | `null`

#### Returns

`true` \| `ValidationError` \| `null` \| `undefined`

#### Inherited from

`Omit.validate`

***

### isDisabled?

> `optional` **isDisabled**: `boolean`

Defined in: node\_modules/@react-types/shared/src/inputs.d.ts:60

Whether the input is disabled.

#### Inherited from

`Omit.isDisabled`

***

### isReadOnly?

> `optional` **isReadOnly**: `boolean`

Defined in: node\_modules/@react-types/shared/src/inputs.d.ts:62

Whether the input can be selected but not changed by the user.

#### Inherited from

`Omit.isReadOnly`

***

### value?

> `optional` **value**: `string` \| `null`

Defined in: node\_modules/@react-types/shared/src/inputs.d.ts:67

The current value (controlled).

#### Inherited from

`Omit.value`

***

### defaultValue?

> `optional` **defaultValue**: `string` \| `null`

Defined in: node\_modules/@react-types/shared/src/inputs.d.ts:69

The default value (uncontrolled).

#### Inherited from

`Omit.defaultValue`

***

### onChange()?

> `optional` **onChange**: (`value`) => `void`

Defined in: node\_modules/@react-types/shared/src/inputs.d.ts:71

Handler that is called when the value changes.

#### Parameters

##### value

`string`

#### Returns

`void`

#### Inherited from

`Omit.onChange`

***

### className?

> `optional` **className**: `ClassNameOrFunction`\<`RadioGroupRenderProps`\>

Defined in: node\_modules/react-aria-components/dist/types.d.ts:47

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.

#### Inherited from

`Omit.className`

***

### style?

> `optional` **style**: `StyleOrFunction`\<`RadioGroupRenderProps`\>

Defined in: node\_modules/react-aria-components/dist/types.d.ts:49

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.

#### Inherited from

`Omit.style`

***

### slot?

> `optional` **slot**: `string` \| `null`

Defined in: node\_modules/react-aria-components/dist/types.d.ts:84

A slot name for the component. Slots allow the component to receive props from a parent component.
An explicit `null` value indicates that the local props completely override all props received from a parent.

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`slot`](DialogButtonProps.md#slot)

***

### validationBehavior?

> `optional` **validationBehavior**: `"native"` \| `"aria"`

Defined in: node\_modules/react-aria-components/dist/types.d.ts:95

Whether to use native HTML form validation to prevent form submission
when the value is missing or invalid, or mark the field as required
or invalid via ARIA.

#### Default

```ts
'native'
```

#### Inherited from

`Omit.validationBehavior`

***

### label?

> `optional` **label**: `string`

Defined in: [src/ui/primitives/Fieldset/Fieldset.tsx:71](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Fieldset/Fieldset.tsx#L71)

#### Inherited from

`SharedFieldProps.label`

***

### description?

> `optional` **description**: `string`

Defined in: [src/ui/primitives/Fieldset/Fieldset.tsx:72](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Fieldset/Fieldset.tsx#L72)

#### Inherited from

`SharedFieldProps.description`

***

### placeholder?

> `optional` **placeholder**: `string`

Defined in: [src/ui/primitives/Fieldset/Fieldset.tsx:73](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Fieldset/Fieldset.tsx#L73)

#### Inherited from

`SharedFieldProps.placeholder`

***

### errorMessage?

> `optional` **errorMessage**: `string` \| (`validation`) => `string`

Defined in: [src/ui/primitives/Fieldset/Fieldset.tsx:74](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Fieldset/Fieldset.tsx#L74)

#### Inherited from

`SharedFieldProps.errorMessage`

***

### children?

> `optional` **children**: `ReactNode`

Defined in: [src/ui/primitives/Radio/Radio.tsx:14](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Radio/Radio.tsx#L14)
